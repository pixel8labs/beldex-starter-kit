// The SDK's chain-facing methods all go through the browser wallet. In Node you get the pure helpers only.
import assert from 'node:assert/strict'
import {
  toAtomic, fromAtomic, toTokenAtomic, fromTokenAtomic,
  checkAddress, buildAuthChallenge, parseAuthChallenge, detectProvider,
} from '@bdxi/web3js'

// 1 BDX = 10^9 atomic units, BigInt end to end.
assert.equal(toAtomic('1.25'), 1_250_000_000n)
assert.equal(fromAtomic(1_250_000_000n), '1.25')
assert.equal(toTokenAtomic('1.5', 6), 1_500_000n)
assert.equal(fromTokenAtomic(1_500_000n, 6), '1.5')
console.log('units ok: 1.25 BDX =', toAtomic('1.25'), 'atomic')

// Shape-only address check. Pass a real address as argv[2] to try it.
const addr = process.argv[2]
if (addr) console.log('checkAddress(testnet):', checkAddress(addr, 'testnet'))
console.log('checkAddress("bxnotreal"):', checkAddress('bxnotreal'))

// beldex-auth-v1 statements round-trip. A backend uses parseAuthChallenge to check domain/nonce/expiry.
// Verifying the signature itself still needs the wallet (bdx_verifyMessage) or beldex-wallet-cli.
const fields = {
  domain: 'localhost:3000', uri: 'http://localhost:3000/', address: 'example-address',
  network: 'testnet', nonce: 'n0nce123', issuedAt: Date.now(), expirationTime: Date.now() + 300_000,
}
const statement = buildAuthChallenge(fields)
assert.deepEqual(parseAuthChallenge(statement), fields)
console.log('auth statement:', statement)

assert.equal(await detectProvider(), null)
console.log('detectProvider() in Node:', null, '(no wallet outside the browser)')

// Not the SDK: the public testnet explorer exposes daemon network info over plain HTTPS.
const res = await fetch('https://testnet.beldex.dev/api/networkinfo')
const { data } = await res.json()
console.log('testnet explorer:', { nettype: data.nettype, height: data.height, hardFork: data.current_hf_version })
