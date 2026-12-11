# Grant notes: Beldex Developer Starter Kit

Category: Developer tools, SDKs and infrastructure.

## Problem

`@bdxi/web3js` gives dapps a careful, well-specified bridge to the Beldex Wallet extension. A new developer still has to assemble everything around it: install the wallet and switch it to testnet, find testnet endpoints and the faucet, work out the Next.js client boundary and handle send outcomes safely. RESEARCH.md lists 13 gaps we hit while building.

## MVP (this repository)

- `template/`: Next.js 16 app with wallet detection, connect, live balance and a testnet BDX transfer through `sendTransactionSafe()`, with network-aware address checks and explorer links.
- `examples/chain-info`: no-build HTML page using the public calls (`getState`, `getNetwork`), then connect and balance.
- `examples/privacy-tokens`: list held tokens, look up a token and send one on testnet (HF22).
- `examples/node-utils`: the SDK helpers that work in Node, plus live testnet data from the explorer API.
- `QUICKSTART.md` covering testnet wallet setup, funding, running the template and troubleshooting.
- `RESEARCH.md` covering what the SDK does today and where developers get stuck.

## Roadmap

1. **More templates.** A checkout and payment-link flow with `idempotencyKey` per order, "Sign in with Beldex" with a server-issued nonce, a Privacy Token dashboard, and a plain Vite + React starter.
2. **`create-beldex-app` CLI.** `npx create-beldex-app my-app --template next` scaffolds a template, writes testnet config and prints wallet setup steps.
3. **Testing kit.** A packaged mock wallet that implements `BeldexProvider` (states, rejections, unknown outcomes, tokens) so dapps can run CI without the extension. We'd offer it upstream to `bdx-web3js`.
4. **Server-side toolkit.** A Node client for LWS and daemon RPC that confirms incoming payments with a view key, plus a JS verifier for SigV1 and `beldex-auth-v1` proofs. This unblocks backends, which the browser-only SDK can't serve today.
5. **Test-wallet funding.** Pre-funded wallets or a keyed faucet API so CI and the CLI can fund test wallets without the CAPTCHA on faucet.beldex.dev, plus test Privacy Tokens for dapp testing.
6. **Docs site.** Guides, API reference generated from the SDK types, and recipes for payments, auth and tokens.
7. **EVM sidechain support.** Once Beldex launches the sidechain, add templates and docs for EVM contracts that bridge to BDX privacy features.
8. **Upstream fixes.** PRs to `bdx-web3js` and the wallet for the docs drift, the `'use client'` directive, checksum validation in `checkAddress` and release builds of the wallet.

## Milestones (rough)

| # | Deliverable | Time |
|---|---|---|
| M1 | Starter kit MVP (this repo), live end-to-end testnet run recorded, upstream docs PRs | 2 weeks |
| M2 | `create-beldex-app` CLI with 3 templates, packaged mock wallet, CI on every template | 4 weeks |
| M3 | Server-side toolkit (payment confirmation, signature verification) and payment-link template | 6 weeks |
| M4 | CI funding for test wallets and docs site | 4 weeks |
| M5 | EVM sidechain templates | Starts when the sidechain testnet launches, about 4 weeks |

We'd release funding per milestone after verification on Beldex testnet, matching the program's staged model.

## Why Pixel8Labs

TODO: team background and relevant past work. The kit came out of building on Beldex directly, and every gap in RESEARCH.md is one we hit ourselves.
