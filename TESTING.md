# Testing the staging demo on Beldex testnet

Staging: **https://beldex-starter-kit-staging.p8l.dev**

| Page | Path |
|---|---|
| Template (connect, balance, send) | `/` |
| Chain info example | `/examples/chain-info/index.html` |
| Privacy tokens example | `/examples/privacy-tokens/index.html` |

Every merge to `main` that touches `template/`, `examples/` or `infra/frontend/` redeploys staging through `.github/workflows/frontend.staging.yml`.

## 1. Install the wallet extension in Chrome

The Beldex Wallet has no Chrome Web Store listing, so you build the testnet version yourself (Node 22 or newer):

```bash
git clone https://github.com/Beldex-Coin/beldex-wallet-extension.git
cd beldex-wallet-extension
npm install
npm run build:chrome:testnet
```

1. Open `chrome://extensions` and switch on **Developer mode** (top right).
2. Click **Load unpacked** and pick the `dist-testnet/` folder.
3. Pin "Beldex Wallet (Testnet)" from the puzzle-piece menu so you can open its side panel.

## 2. Create a testnet wallet

1. Open the side panel and choose **Create wallet**.
2. Set a password and write down the 25-word seed. The wallet quizzes you on it.
3. Check for the amber testnet label next to the wordmark. If it's missing, go to **Settings → Network** and pick testnet.
4. Copy your address from the receive screen. Testnet addresses start with `9`, `A` or `B`.

Use a fresh wallet for testing. Never import a mainnet seed into a test build.

## 3. Get test BDX

Testnet runs proof of stake, so you can't mine, and we found no public faucet. Send this to the Beldex team (community channels linked from beldex.io, or your grant contact):

> Hi Beldex team, we're building a developer starter kit on Beldex testnet as part of a grant application. Could you send some testnet BDX to this address so we can test transfers and Privacy Tokens?
>
> `<your testnet address>`
>
> About 100 testnet BDX would cover our test runs. If there's a testnet faucet we missed, a link would help too. Thanks!

Funds show up in the wallet after it syncs. You can confirm the chain height on `https://testnet.beldex.dev`.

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

Needs wallet extension v1.3+ and a token on testnet. Tokens are registered in the wallet panel, not from a dapp.

1. Open the privacy tokens example and click **Connect and list my tokens**.
2. Paste a token id and click **getTokenInfo**.
3. Send a small amount to your second wallet. The fee comes out of your BDX balance.
