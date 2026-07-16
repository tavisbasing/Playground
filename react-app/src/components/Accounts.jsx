import React from 'react'
import { api } from '../api/client.js'
import { fmt, greeting, useApi } from '../lib.js'
import { IconPlus, IconBack } from './icons.jsx'

const Skel = ({ h = 76 }) => <div className="skeleton" style={{ height: h }} />

export function AccountsPage({ isMobile, mask, onOpenAccount, onNav, onBpay }) {
  const { data: accounts, loading } = useApi(() => api.getAccounts(), [])

  const totCash = (accounts || []).filter((a) => a.balance > 0).reduce((x, a) => x + a.balance, 0)
  const totOwing = (accounts || []).filter((a) => a.balance < 0).reduce((x, a) => x - a.balance, 0)

  return (
    <div className="page" style={{ maxWidth: 980, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h2 style={{ margin: '0 0 2px', fontSize: 26, fontWeight: 800, letterSpacing: -0.4 }}>{greeting()}, Sarah</h2>
        <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted)' }}>Here's where your money is today.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ background: 'var(--teal)', borderRadius: 16, padding: '18px 20px', color: '#fff' }}>
          <p style={{ margin: '0 0 4px', fontSize: 12.5, fontWeight: 600, color: 'rgba(255,255,255,.7)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Cash available</p>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>{loading ? '…' : mask(fmt(totCash))}</p>
        </div>
        <div className="card" style={{ padding: '18px 20px' }}>
          <p style={{ margin: '0 0 4px', fontSize: 12.5, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Total owing</p>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>{loading ? '…' : mask(fmt(totOwing))}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={() => onNav('payments')} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12, border: 'none', borderRadius: 12, background: 'var(--gold)', color: 'var(--ink)', fontSize: 14, fontWeight: 700 }}>
          <IconPlus size={17} />Pay someone
        </button>
        <button className="btn-outline" style={{ flex: 1, borderRadius: 12 }} onClick={onBpay}>BPAY</button>
        <button className="btn-outline" style={{ flex: 1, borderRadius: 12 }} onClick={() => onNav('cards')}>My cards</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 14 }}>
        {loading
          ? [1, 2, 3, 4, 5].map((n) => <Skel key={n} />)
          : accounts.map((a) => (
              <button key={a.id} onClick={() => onOpenAccount(a.id)} className="card"
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, textAlign: 'left' }}>
                <div style={{ width: 44, height: 44, flex: 'none', borderRadius: 12, background: a.iconBg, color: a.iconCol, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 800 }}>{a.tag}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 2px', fontSize: 15.5, fontWeight: 700 }}>{a.name}</p>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.sub}</p>
                </div>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 800, letterSpacing: -0.3, whiteSpace: 'nowrap' }}>{mask(fmt(a.balance))}</p>
              </button>
            ))}
      </div>
    </div>
  )
}

export function AccountDetailPage({ accountId, mask, onBack, onNav, toast }) {
  const { data: account } = useApi(() => api.getAccount(accountId), [accountId])
  const { data: txns, loading } = useApi(() => api.getTransactions({ accountId }), [accountId])

  return (
    <div className="page" style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <button onClick={onBack} style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', border: 'none', borderRadius: 99, background: 'transparent', color: 'var(--teal)', fontSize: 14, fontWeight: 700 }}>
        <IconBack size={16} />Accounts
      </button>
      <div style={{ background: 'linear-gradient(140deg,#0A6E6E,#084B4F)', borderRadius: 18, padding: 24, color: '#fff' }}>
        <p style={{ margin: '0 0 2px', fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,.75)' }}>{account?.name ?? '…'}</p>
        <p style={{ margin: '0 0 10px', fontSize: 34, fontWeight: 800, letterSpacing: -0.6 }}>{account ? mask(fmt(account.balance)) : '…'}</p>
        <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,.65)' }}>{account?.sub ?? ''}</p>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button onClick={() => onNav('payments')} style={{ padding: '10px 16px', border: 'none', borderRadius: 99, background: 'var(--teal)', color: '#fff', fontSize: 13.5, fontWeight: 700 }}>Pay from this account</button>
        <button className="btn-outline" onClick={() => toast('Your statement PDF is being prepared')}>Statements</button>
        <button className="btn-outline" onClick={() => toast('Account nicknames are coming soon')}>Rename</button>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <p className="card-header">Recent transactions</p>
        {loading && <div style={{ padding: 18 }}><Skel h={120} /></div>}
        {!loading && txns.length === 0 && <p style={{ margin: 0, padding: 28, textAlign: 'center', fontSize: 14, color: 'var(--muted)' }}>No transactions yet.</p>}
        {!loading && txns.map((t) => (
          <div key={t.id} className="row">
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: '0 0 2px', fontSize: 14.5, fontWeight: 600 }}>{t.merchant}</p>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{t.date} · {t.category}</p>
            </div>
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 700, whiteSpace: 'nowrap', color: t.amount > 0 ? 'var(--pos)' : 'var(--ink)' }}>
              {mask((t.amount > 0 ? '+' : '') + fmt(t.amount))}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
