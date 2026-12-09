# Beldex starter kit

Templates and examples for building privacy-first apps on Beldex testnet with [`@bdxi/web3js`](https://www.npmjs.com/package/@bdxi/web3js) and the Beldex Wallet extension.

Start with [QUICKSTART.md](QUICKSTART.md). Staging demo: https://beldex-starter-kit-staging.p8l.dev (testing steps in [TESTING.md](TESTING.md)).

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
