# Research: building on Beldex testnet with `@bdxi/web3js`

Checked on 2026-12-09.

## Sources

- npm `@bdxi/web3js@1.0.2` (published 2026-10-27): README, CHANGELOG, `docs/PROTOCOL.md`, type declarations and the built `dist/` code
- GitHub `Beldex-Coin/bdx-web3js` (examples, issues)
- GitHub `Beldex-Coin/beldex-wallet-extension` (README, `.env.example`, releases, `package.json`)
- Testnet explorer `https://testnet.beldex.dev` and its JSON API
- `https://beldex.io/grants`

## What the SDK is

`@bdxi/web3js` connects a web page to the **Beldex Wallet browser extension**. It plays the role MetaMask's provider plays on Ethereum. The page talks to the extension over `window.postMessage` (protocol v1, specified in `PROTOCOL.md`), and the extension holds the keys, scans the chain through a light-wallet server (LWS) and signs.

The SDK has no chain client of its own: no daemon RPC, no LWS client, no key handling. Every chain-facing call needs the user's wallet in the same browser.

Package facts:

- Zero runtime dependencies. ESM, CJS and an IIFE global (`window.BdxWeb3`), plus `.d.ts`.
- React bindings at `@bdxi/web3js/react`: `BeldexProvider`, `ConnectButton`, `useBeldex`, `useConnect`, `useBalance`, `useSignMessage`.
- Amounts are BigInt atomic units (1 BDX = 10^9).

### Methods (verified in `dist/*.d.ts`)

| SDK call | Wire method | Access |
|---|---|---|
| `getState()` | `bdx_getState` | public |
| `getNetwork()` | `bdx_getNetwork` | public (`walletVersion` only after connect) |
| `verifyMessage()` | `bdx_verifyMessage` | public |
| `resolveBns()` | `bdx_resolveBns` | public |
| `connect()` / `disconnect()` | `bdx_connect` / `bdx_disconnect` | approval / none (no-op without a grant) |
| `getAddress()`, `getBalance()` | `bdx_getAddress`, `bdx_getBalance` | connected |
| `getTokenBalance()`, `getTokenBalances()`, `getTokenInfo()` | `bdx_getToken*` | connected, wallet v1.3+, HF22 chain |
| `sendTransaction()`, `sendTransactionSafe()` | `bdx_sendTransaction` | approval on every send |
| `getOperationStatus()` | `bdx_getOperationStatus` | granted origins |
| `signMessage()`, `signAuthChallenge()`, `connectWithProof()` | `bdx_signMessage`, `bdx_signAuthChallenge` | approval |

Helpers that run anywhere, Node included: `toAtomic`, `fromAtomic`, `toTokenAtomic`, `fromTokenAtomic`, `checkAddress`, `buildAuthChallenge`, `parseAuthChallenge`, `validateSigningText`.

Events: `connect`, `disconnect`, `accountsChanged`, `networkChanged`, `balanceChanged`, `lock`, `unlock`.

## Testnet

- Explorer: `https://testnet.beldex.dev`. At the time of writing it reported height 4,388,025, hard fork 22, `POS: true`.
- Explorer JSON: `GET https://testnet.beldex.dev/api/networkinfo` works without auth (used in `examples/node-utils`).
- Wallet defaults for testnet: LWS `https://lwstestapi.rpcnode.stream`, daemon JSON-RPC `http://209.126.86.93:29091/json_rpc`.
- Testnet addresses start with `9`, `A` or `B`. Mainnet addresses start with `bx`.
- HF22 is live on testnet, so Privacy Tokens (confidential assets) work there through wallet v1.3+.

## Wallet extension

- The wallet is on the Chrome Web Store (https://chromewebstore.google.com/detail/beldex-wallet/onhnehjhhionmnbidajneakngpiefapa), linked from Beldex's setup guide. Building from source (`npm run build:chrome:testnet`, then load `dist-testnet/` unpacked) still works for testing unreleased wallet changes. (Our first pass missed the store listing.)
- The extension switches networks at runtime (Settings → Network). The same keypair produces a different address on each chain.
- The extension only connects to `https` origins and loopback (`localhost`), so local dev on `http://localhost` works and plain `http` LAN hosts don't.
- The extension can't receive on subaddresses, because its LWS can't scan them. The protocol still allows sending to one. `paymentId` is rejected, so use integrated addresses instead.

## What we verified

- The template (`template/`, Next.js 16 + React 19) builds with `next build` on Node 22.
- With no extension installed, the template shows the "wallet not found" state.
- In Chrome we injected a mock provider that implements the public `BeldexProvider` interface and announces itself over `beldex:announceProvider`. Against it, the template ran detect → connect → balance → send, and its address check blocked a mainnet address on testnet. After a failed send, pressing Send again with the same details reused the same `idempotencyKey`. The send button also refuses to run unless the wallet is on testnet. The send went out on the wire as `{ to, amount: "1500000000", idempotencyKey }`.
- `examples/chain-info` and `examples/privacy-tokens` worked against the same kind of mock, using the IIFE build from jsDelivr.
- `examples/node-utils` runs on Node 22 against the live testnet explorer.

## What we could not verify

- **Real extension round trip.** We did not build or load the wallet extension in this session, and we created no wallet. Connect, balance and send against the real extension still need a manual run (see QUICKSTART.md).
- **A real testnet transfer.** The official faucet (https://faucet.beldex.dev, 205 tBDX per address per 24h) sits behind a CAPTCHA, so a person has to claim the funds. We didn't claim any. (Our first pass missed this faucet.)

## Gaps and rough edges (grant material)

Ranked by how much each one slows a new developer down.

1. **No server-side path.** Every read goes through the user's browser wallet. A backend can't confirm that a payment arrived, read chain state or look up a transaction with this SDK. Payment links, checkouts and anything with a backend hit this first. Fix: a Node client for LWS and daemon RPC that can check incoming payments with a view key.
2. **No server-side signature check.** `verifyMessage()` routes through the wallet extension. A backend verifying a "Sign in with Beldex" proof needs `beldex-wallet-cli`. Fix: a pure JS (or WASM) SigV1 verifier.
3. **The faucet can't be scripted.** https://faucet.beldex.dev works but is CAPTCHA-gated, so CI and a CLI scaffolder can't fund a fresh test wallet. Fix: a faucet API key for registered developers, or pre-funded CI wallets.
4. **The wallet's GitHub releases have no builds.** The store covers normal installs, but the `v1.0.0` release has no zip, so trying an unreleased wallet change means a source build.
5. **Version numbers don't line up.** SDK docs gate features on wallet "v1.2+" and "v1.3+", while the extension's `package.json` says `1.0.5` and the only tag is `v1.0.0`. You can't tell which build supports tokens without trying. In practice the Chrome Web Store build 1.0.4 answers `bdx_getTokenBalances` on testnet (checked 2026-12-09).
6. **No `'use client'` in the React entry.** Next.js App Router users have to import it from their own client component. The template shows the workaround. Upstream fix: [bdx-web3js#5](https://github.com/Beldex-Coin/bdx-web3js/pull/5).
7. **Docs drift.**
   - The CHANGELOG lists Privacy Tokens and testnet support under "Unreleased", yet they ship in 1.0.2. There are no 1.0.1 or 1.0.2 entries. Not sent upstream: the repo's `package.json` says 1.0.1 while npm ships 1.0.2, so only the maintainers know which version shipped which entry.
   - The README's API list shows `buildAuthChallenge(address, nonce, ts)`, while the real signature takes one object. Upstream fix: [bdx-web3js#3](https://github.com/Beldex-Coin/bdx-web3js/pull/3).
   - The README lists `.isUnknownOutcome(e)` alongside the `BeldexWeb3` helpers. That static exists only on `BdxRpcError`. Upstream fix adds it to `BeldexWeb3`: [bdx-web3js#4](https://github.com/Beldex-Coin/bdx-web3js/pull/4).
   - The wallet's `.env.example` says there is "no in-app network switcher", and its README describes one.
8. **The upstream examples aren't usable outside the repo.** `examples/` isn't in the npm tarball, and the React demo depends on `file:../..`.
9. **No packaged mock wallet.** You need a mock to test a dapp in CI. The SDK repo has one inline in `vanilla.html`, but the package doesn't export it.
10. **`checkAddress` checks shape only.** It checks prefix and length but not the base58 checksum, so a typo passes in the page and only the wallet catches it. Not sent upstream: a fix needs a Keccak-256 implementation in a zero-dependency package, and the repo has issues disabled.
11. **`ConnectButton` install link** defaults to `https://beldex.io`, which has no install instructions.
12. **The testnet daemon RPC uses plain `http` on a raw IP.** Pages served over https can't call it.
13. **No SRI hashes published.** The IIFE build is the easy no-build path, but nothing publishes `integrity` hashes for CDN use. The examples pin the version without SRI.

## Design notes for dapp builders

- Beldex hides amounts and parties, so no API lists an address's transactions. Keep your own record (tx hash plus explorer link) of payments your dapp starts.
- Use `sendTransactionSafe()` with a stable `idempotencyKey`, such as an order id. A timeout then returns `unresolved` instead of tempting a second payment.
- Token decimals must come from `getTokenInfo()` or `getTokenBalances()`, never from user input.
- A token balance with `status: 'unknown'` means the chain gave no answer. Don't show it as zero.
