# Quickstart: Beldex testnet app in 15 minutes

You'll install the Beldex Wallet extension, point it at testnet, fund it, and run the Next.js template to connect, read your balance and send test BDX.

## 1. Prerequisites

- Node 22 (the template needs Node 20.9 or newer; `.nvmrc` pins 22)
- Chrome, Brave or Edge (Firefox works for the wallet, but these steps use Chrome)

## 2. Install the wallet extension

Install **Beldex Wallet** from the Chrome Web Store: https://chromewebstore.google.com/detail/beldex-wallet/onhnehjhhionmnbidajneakngpiefapa

Open the side panel, create a wallet and write down the 25-word seed. Go to **Settings → Network** and pick **testnet**. The header shows an amber testnet label.

Copy your address. Testnet addresses start with `9`, `A` or `B`. A `bx…` address is mainnet.

## 3. Get test BDX

Claim 205 tBDX from the official faucet at https://faucet.beldex.dev. Connect your wallet or paste your testnet address, complete the CAPTCHA and click **Get Faucet**. You can claim once per address every 24 hours.

Your balance appears once the wallet syncs. Check incoming transactions on `https://testnet.beldex.dev`.

## 4. Run the template

```bash
cd template
corepack enable   # once; the template pins pnpm
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The wallet only talks to `https` pages and `localhost`, so a LAN IP won't connect.

1. Click **Connect Beldex Wallet** and approve in the side panel.
2. The page shows the network, your address and your spendable balance, which refreshes every 15 seconds.
3. Enter a testnet address and an amount, click **Send** and approve in the wallet. You'll get a fee and a link to the transaction on the testnet explorer.

## 5. Try the examples

The hosted staging copy and a full test walkthrough live in [TESTING.md](TESTING.md).

```bash
# chain info + balance and privacy tokens: plain HTML, no build step
python3 -m http.server 8080 -d examples
# then open http://localhost:8080/chain-info/ or http://localhost:8080/privacy-tokens/

# Node helpers + live testnet height
cd examples/node-utils && npm install && npm start
```

## Troubleshooting

| You see | Fix |
|---|---|
| "Beldex Wallet extension not found" | Load the extension, then reload the page. Serve from `localhost`, not a LAN IP or `file://`. |
| Network shows `mainnet` | Wallet **Settings → Network → testnet**. |
| `Balance error` or 4900 | Unlock the wallet in the side panel. |
| "mainnet address, but the wallet is on testnet" | You pasted a `bx…` address. Use a testnet address. |
| "Outcome not known yet" after a send | The transfer may still go through. Check the wallet history before you send again. |
| Token calls fail with -32601 | Your wallet build predates Privacy Token support. Rebuild from the latest extension source. |
