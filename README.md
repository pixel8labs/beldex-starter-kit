# Beldex Starter Kit

From zero to a working Beldex testnet dapp in minutes: a Next.js template, no-build examples and testnet docs built on [`@bdxi/web3js`](https://www.npmjs.com/package/@bdxi/web3js).

**Demo video (45 s):** https://www.youtube.com/watch?v=vGeMWl0moqs
**Live staging:** https://beldex-starter-kit-staging.p8l.dev

![The template on staging, before a wallet is connected](docs/staging-template.png)

## Built today vs funded by the grant

**Built today** (this repository, running on Beldex testnet):
- Next.js template: wallet detection, connect, live balance, and testnet BDX transfers through `sendTransactionSafe()` with network-aware address checks
- No-build examples for chain info and Privacy Tokens (HF22), plus Node helpers
- [QUICKSTART.md](QUICKSTART.md) and [TESTING.md](TESTING.md): wallet install, the testnet faucet, a first transfer
- [RESEARCH.md](RESEARCH.md): what the SDK supports today and 13 gaps we hit while building
- Staging deploy on every merge to `main`, CI on every PR

**Funded by the grant** (milestones in [GRANT_NOTES.md](GRANT_NOTES.md)):
- M1: a recorded end-to-end testnet run and upstream docs fixes to `bdx-web3js`
- M2: `create-beldex-app` CLI with 3 templates, a packaged mock wallet, CI on every template
- M3: server-side toolkit (payment confirmation with a view key, signature verification) and a payment-link template
- M4: funded test wallets for CI and a docs site
- M5: EVM sidechain templates, once the sidechain testnet launches

## What's in the repo

| Path | What it shows |
|---|---|
| `template/` | Next.js app: connect, live balance, send testnet BDX |
| `examples/chain-info/` | No-build HTML: public chain info, connect, balance |
| `examples/privacy-tokens/` | No-build HTML: list, look up and send Privacy Tokens (HF22) |
| `examples/theme.css` | Design tokens and base styles shared by the template and the HTML examples |
| `examples/node-utils/` | SDK helpers in Node, plus live testnet data from the explorer |
| `RESEARCH.md` | What the SDK supports, what we verified, gaps |
| `GRANT_NOTES.md` | Scope, roadmap and milestones for the Beldex grant |

The SDK only runs in a browser with the wallet extension installed. Server-side code gets the pure helpers (unit conversion, address shape checks, auth statement parsing) and nothing that touches the chain.

## License

MIT, see [LICENSE](LICENSE).
