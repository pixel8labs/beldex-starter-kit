'use client'
// @bdxi/web3js/react ships without a 'use client' directive, so it must be imported from a client component.

import { useRef, useState, type FormEvent } from 'react'
import { BeldexProvider, ConnectButton, useBalance, useBeldex } from '@bdxi/web3js/react'
import { BdxRpcError, checkAddress, fromAtomic, toAtomic } from '@bdxi/web3js'

const EXPLORER_TX = 'https://testnet.beldex.dev/tx/'
const WALLET_STORE = 'https://chromewebstore.google.com/detail/beldex-wallet/onhnehjhhionmnbidajneakngpiefapa'
// ConnectButton merges this over its inline defaults; undefined drops each default so theme.css applies.
const UNSTYLED = { background: undefined, color: undefined, border: undefined, cursor: undefined, padding: undefined, fontWeight: undefined, fontFamily: undefined, fontSize: undefined }

export default function Page() {
  return (
    <BeldexProvider>
      <h1>Beldex testnet starter</h1>
      <ConnectButton className="btn btn-primary" style={UNSTYLED} installUrl={WALLET_STORE} />
      <Wallet />
      <p>
        More examples: <a href="/examples/chain-info/index.html">chain info</a> ·{' '}
        <a href="/examples/privacy-tokens/index.html">privacy tokens</a>
      </p>
    </BeldexProvider>
  )
}

function Wallet() {
  const { status, address, network } = useBeldex()
  if (status === 'detecting') return <p>Looking for the Beldex Wallet extension…</p>
  if (status === 'unavailable')
    return <p>Beldex Wallet extension not found. Install it from the Chrome Web Store, then switch it to testnet in Settings → Network.</p>
  if (!address) return <p>Click Connect and approve the request in the wallet.</p>
  return (
    <>
      <section>
        <p>
          Network: <b>{network}</b>
          {network !== 'testnet' && <span className="warn"> (switch the wallet to testnet: Settings → Network)</span>}
        </p>
        <p>Address: <code>{address}</code></p>
        <Balance />
      </section>
      <Send />
    </>
  )
}

function Balance() {
  const { balance, error, refresh } = useBalance({ pollMs: 15000 })
  if (error) return <p className="err">Balance error: {error.message}</p>
  if (!balance) return <p>Loading balance…</p>
  return (
    <p>
      Spendable: <b>{fromAtomic(balance.unlocked)} BDX</b> (total {fromAtomic(balance.total)})
      {balance.approximate && ' (approx.)'} at height {balance.height}{' '}
      <button className="btn-sm" onClick={refresh}>Refresh</button>
    </p>
  )
}

function Send() {
  const { bdx, network } = useBeldex()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ text: string; err?: boolean; tx?: string } | null>(null)
  // Reusing the key for the same (to, amount) lets the wallet replay an earlier outcome instead of paying twice.
  const pending = useRef<{ to: string; amount: string; key: string } | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!bdx || !network) return
    if (network !== 'testnet') return setMsg({ text: 'This template only sends on testnet. Switch the wallet network.', err: true })
    const check = checkAddress(to.trim(), network)
    if (!check.valid) return setMsg({ text: `Invalid ${network} address: ${check.reason}`, err: true })
    let atomic: bigint
    try {
      atomic = toAtomic(amount.trim())
    } catch {
      return setMsg({ text: 'Invalid amount', err: true })
    }
    setBusy(true)
    setMsg({ text: 'Approve the transfer in the wallet…' })
    try {
      const p = pending.current
      const key = p && p.to === to.trim() && p.amount === amount.trim() ? p.key : crypto.randomUUID()
      pending.current = { to: to.trim(), amount: amount.trim(), key }
      const r = await bdx.sendTransactionSafe({ to: to.trim(), amount: atomic, idempotencyKey: key })
      if (r.status === 'confirmed') {
        pending.current = null
        setMsg({ text: `Sent${r.idempotent ? ' (recovered earlier send)' : ''}. Fee ${fromAtomic(r.fee)} BDX`, tx: r.txHash })
      } else setMsg({ text: 'Outcome not known yet. Pressing Send again with the same details checks it without paying twice.', err: true })
    } catch (e) {
      if (BdxRpcError.isUserRejection(e)) setMsg({ text: 'Rejected in the wallet.' })
      else setMsg({ text: (e as Error).message, err: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <h2>Send BDX</h2>
      <form onSubmit={onSubmit}>
        <label>Recipient address<input value={to} onChange={e => setTo(e.target.value)} required /></label>
        <label>Amount (BDX)<input value={amount} onChange={e => setAmount(e.target.value)} inputMode="decimal" required /></label>
        <button className="btn-primary" disabled={busy}>Send</button>
      </form>
      {msg && (
        <p className={msg.err ? 'err' : undefined}>
          {msg.text}
          {msg.tx && (
            <> <a href={EXPLORER_TX + msg.tx} target="_blank" rel="noreferrer">View tx</a></>
          )}
        </p>
      )}
    </section>
  )
}
