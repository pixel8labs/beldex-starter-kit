# Testing the staging demo on Beldex testnet

Staging: **https://beldex-starter-kit-staging.p8l.dev**

| Page | Path |
|---|---|
| Template (connect, balance, send) | `/` |
| Chain info example | `/examples/chain-info/index.html` |
| Privacy tokens example | `/examples/privacy-tokens/index.html` |

Every merge to `main` that touches `template/`, `examples/` or `infra/frontend/` redeploys staging through `.github/workflows/frontend.staging.yml`.

## 1. Install the wallet extension in Chrome

Install **Beldex Wallet** from the Chrome Web Store: https://chromewebstore.google.com/detail/beldex-wallet/onhnehjhhionmnbidajneakngpiefapa

Beldex's own setup guide links this listing (https://beldex.io/blog/how-to-set-up-the-beldex-extension-wallet). Pin it from the puzzle-piece menu so you can open its side panel.

## 2. Switch to testnet and get your testnet address

1. Open the side panel. Create a wallet, or use the one you already have.
2. Go to **Settings → Network** and pick **testnet**. An amber testnet label appears next to the wordmark.
3. Copy your address from the receive screen. On testnet it starts with `9`, `A` or `B`.

The same account has a different address on each network. A mainnet address starts with `bx`, and the faucet and the template both reject it on testnet. If you'd rather keep test keys apart from real funds, create a separate wallet just for testing.

## 3. Get test BDX from the faucet

1. Open the official faucet: https://faucet.beldex.dev
2. Click **Connect Wallet** so it fills in your testnet address, or paste the `9…`/`A…`/`B…` address yourself.
3. Complete the CAPTCHA and click **Get Faucet**.

The faucet gives 205 tBDX per address (and per IP) every 24 hours. Test BDX has no monetary value. Funds show up after the wallet syncs, and you can follow the chain on https://testnet.beldex.dev. Registering a Privacy Token needs about 200 tBDX, so one faucet claim covers it.

If the faucet is down, ask in the Beldex community channels linked from beldex.io and post your testnet address.

## 4. Smoke test (no wallet needed)

1. Open the staging root. You should see "Install Beldex Wallet" and "Beldex Wallet extension not found".
2. Open the chain info example. The "Testnet explorer" line shows `testnet` and a block height close to the one on testnet.beldex.dev.
3. Open DevTools → Console. You should see no errors on either page.

## 5. Wallet test (needs the extension)

1. Reload the staging root with the wallet unlocked. The button changes to **Connect Beldex Wallet**.
2. Click it and approve in the side panel. The page shows `Network: testnet`, your address and your balance.
3. Open the chain info example. `getState()` and `getNetwork()` print without connecting. **Connect** then adds your balance.

## 6. Test transfer (needs test BDX)

1. On the staging root, paste a second testnet address. You can create a second wallet in the extension to get one.
2. Enter `1` as the amount and click **Send**.
3. Approve in the side panel. Check that the approval card shows the right amount and recipient.
4. The page shows the fee and a **View tx** link. Open it on testnet.beldex.dev.
5. Switch to the second wallet. The 1 BDX arrives after the wallet syncs, and unlocks after the chain's unlock period.

Negative checks:

- Paste a mainnet `bx…` address. The page refuses it before the wallet opens.
- Click **Send**, then reject in the wallet. The page shows "Rejected in the wallet." and no error.

## 7. Privacy tokens (optional)

Needs a wallet build with token support (the Chrome Web Store 1.0.4 works) and a token on testnet. Tokens are registered in the wallet panel, not from a dapp.

1. Open the privacy tokens example and click **Connect and list my tokens**.
2. Paste a token id and click **getTokenInfo**.
3. Send a small amount to your second wallet. The fee comes out of your BDX balance.
