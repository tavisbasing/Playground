import React from 'react'
import { api } from '../api/client.js'
import { fmt, useApi } from '../lib.js'
import { IconCheck } from './icons.jsx'

const TABS = [
  { key: 'pay', label: 'Pay someone' },
  { key: 'payid', label: 'PayID' },
  { key: 'bpay', label: 'BPAY' },
  { key: 'sched', label: 'Scheduled' },
  { key: 'payees', label: 'Payees' },
]

const FormCard = ({ children }) => (
  <div className="card" style={{ borderRadius: 18, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>
)

export function PaymentsPage({ initialTab = 'pay', toast }) {
  const [tab, setTab] = React.useState(initialTab)
  const [receipt, setReceipt] = React.useState(null)
  const [amount, setAmount] = React.useState('')
  const [payee, setPayee] = React.useState('')
  const [payId, setPayId] = React.useState('')
  const [biller, setBiller] = React.useState('')
  const [busy, setBusy] = React.useState(false)

  const { data: payees } = useApi(() => api.getPayees(), [])
  const { data: scheduled } = useApi(() => api.getScheduledPayments(), [])

  React.useEffect(() => {
    if (payees && payees.length && !payee) setPayee(payees[0].name)
  }, [payees]) // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async () => {
    const amt = parseFloat(String(amount).replace(/[^0-9.]/g, ''))
    if (!amt || amt <= 0) { toast('Enter an amount first'); return }
    let to = payee
    if (tab === 'payid') to = payId.trim() || 'PayID recipient'
    if (tab === 'bpay') to = biller.trim() ? 'BPAY biller ' + biller.trim() : 'BPAY biller'
    setBusy(true)
    const r = await api.createPayment({ kind: tab, to, amount: amt })
    setBusy(false)
    setReceipt({ ...r, to, amount: amt })
    setAmount('')
  }

  const pick = (key) => { setTab(key); setReceipt(null) }

  return (
    <div className="page" style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>Payments</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TABS.map((t) => (
          <button key={t.key} className={'chip' + (tab === t.key ? ' active' : '')} onClick={() => pick(t.key)}>{t.label}</button>
        ))}
      </div>

      {receipt && (
        <div className="card" style={{ borderRadius: 18, padding: '36px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center', animation: 'fadeUp .3s ease' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--pos-tint)', color: 'var(--pos)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconCheck size={30} />
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 21, fontWeight: 800 }}>Payment sent</p>
          <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)' }}>{fmt(receipt.amount)} to {receipt.to}</p>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>Receipt no. {receipt.receiptNumber} · From {receipt.fromAccountName}</p>
          <button className="btn-primary" style={{ marginTop: 10, padding: '12px 22px', fontSize: 14.5 }} onClick={() => setReceipt(null)}>Make another payment</button>
        </div>
      )}

      {!receipt && tab === 'pay' && (
        <FormCard>
          <label className="field">To
            <select value={payee} onChange={(e) => setPayee(e.target.value)}>
              {(payees || []).map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
            </select>
          </label>
          <label className="field">From
            <select>
              <option>Everyday Account — $4,382.16</option>
              <option>Bonus Saver — $18,940.55</option>
            </select>
          </label>
          <label className="field">Amount
            <input type="text" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label className="field">Description <span style={{ fontWeight: 500, color: 'var(--muted)' }}>(optional)</span>
            <input type="text" placeholder="e.g. Dinner split" />
          </label>
          <button className="btn-primary" disabled={busy} onClick={submit}>{busy ? 'Sending…' : 'Pay now'}</button>
        </FormCard>
      )}

      {!receipt && tab === 'payid' && (
        <FormCard>
          <label className="field">PayID (mobile or email)
            <input type="text" placeholder="0400 000 000 or name@email.com" value={payId} onChange={(e) => setPayId(e.target.value)} />
          </label>
          <label className="field">Amount
            <input type="text" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <div style={{ padding: '12px 14px', background: 'var(--bg)', borderRadius: 10 }}>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: 'var(--muted)' }}>We'll show you the registered name before the money leaves your account.</p>
          </div>
          <button className="btn-primary" disabled={busy} onClick={submit}>{busy ? 'Checking…' : 'Continue'}</button>
        </FormCard>
      )}

      {!receipt && tab === 'bpay' && (
        <FormCard>
          <label className="field">Biller code
            <input type="text" placeholder="e.g. 754382" value={biller} onChange={(e) => setBiller(e.target.value)} />
          </label>
          <label className="field">Customer reference number
            <input type="text" placeholder="From your bill" />
          </label>
          <label className="field">Amount
            <input type="text" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <button className="btn-primary" disabled={busy} onClick={submit}>{busy ? 'Sending…' : 'Pay bill'}</button>
        </FormCard>
      )}

      {!receipt && tab === 'sched' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          {(scheduled || []).map((s) => (
            <div key={s.id} className="row" style={{ padding: '15px 18px' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: '0 0 2px', fontSize: 14.5, fontWeight: 700 }}>{s.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{s.frequency} · next {s.next}</p>
              </div>
              <p style={{ margin: 0, fontSize: 14.5, fontWeight: 800, whiteSpace: 'nowrap' }}>{fmt(s.amount)}</p>
            </div>
          ))}
        </div>
      )}

      {!receipt && tab === 'payees' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            {(payees || []).map((p) => (
              <div key={p.id} className="row">
                <div style={{ width: 40, height: 40, flex: 'none', borderRadius: '50%', background: 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>
                  {p.name.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 2px', fontSize: 14.5, fontWeight: 700 }}>{p.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-outline" style={{ alignSelf: 'flex-start', padding: '11px 18px' }} onClick={() => toast('New payees are verified with an SMS code')}>+ Add payee</button>
        </div>
      )}
    </div>
  )
}
