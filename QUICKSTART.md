# Quickstart: Beldex testnet app in 15 minutes

You'll install the Beldex Wallet extension, point it at testnet, fund it, and run the Next.js template to connect, read your balance and send test BDX.

## 1. Prerequisites

- Node 22 (the template needs Node 20.9 or newer; `.nvmrc` pins 22)
- Chrome, Brave or Edge (Firefox works for the wallet, but these steps use Chrome)
- git

## 2. Install the wallet extension (testnet build)

The extension has no store listing yet, so build it from source:

```bash
git clone https://github.com/Beldex-Coin/beldex-wallet-extension.git
cd beldex-wallet-extension
npm install
npm run build:chrome:testnet
```

Then open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `dist-testnet/` folder. The extension shows up as "Beldex Wallet (Testnet)".

Open the side panel, create a wallet and write down the 25-word seed. Check that the header shows the amber testnet label. If it doesn't, switch in **Settings → Network**.

Copy your address. Testnet addresses start with `9`, `A` or `B`.

## 3. Get test BDX

Testnet runs proof of stake, so you can't mine test BDX, and we found no public faucet. To get funds:

- Ask in the Beldex developer community channels (linked from beldex.io) and post your testnet address.
- If you hold a Beldex grant, ask your grant contact.
- Or have a teammate with testnet funds send you some.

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
