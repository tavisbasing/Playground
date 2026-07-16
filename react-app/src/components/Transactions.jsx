import React from 'react'
import { api } from '../api/client.js'
import { fmt, useApi } from '../lib.js'
import { accountLabels } from '../api/mockData.js'

const CHIPS = [
  { key: 'all', label: 'All accounts' },
  { key: 'ev', label: 'Everyday' },
  { key: 'sv', label: 'Saver' },
  { key: 'cc', label: 'Credit card' },
]

export function TransactionsPage({ mask }) {
  const [filter, setFilter] = React.useState('all')
  const [query, setQuery] = React.useState('')
  const { data: txns, loading } = useApi(() => api.getTransactions({ accountId: filter, query }), [filter, query])

  return (
    <div className="page" style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>Transactions</h2>
      <input type="text" placeholder="Search merchants…" value={query} onChange={(e) => setQuery(e.target.value)}
        style={{ padding: '13px 16px', border: '1.5px solid var(--border-input)', borderRadius: 12, fontSize: 15, background: '#fff' }} />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {CHIPS.map((c) => (
          <button key={c.key} className={'chip' + (filter === c.key ? ' active' : '')} onClick={() => setFilter(c.key)}>{c.label}</button>
        ))}
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        {loading && <div style={{ padding: 18 }}><div className="skeleton" style={{ height: 160 }} /></div>}
        {!loading && txns.length === 0 && (
          <p style={{ margin: 0, padding: 28, textAlign: 'center', fontSize: 14, color: 'var(--muted)' }}>No transactions match your search.</p>
        )}
        {!loading && txns.map((t) => (
          <div key={t.id} className="row">
            <div style={{ width: 40, height: 40, flex: 'none', borderRadius: '50%', background: '#EAF2F1', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>
              {t.merchant.slice(0, 2).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: '0 0 2px', fontSize: 14.5, fontWeight: 600 }}>{t.merchant}</p>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{t.date} · {accountLabels[t.accountId]}</p>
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
