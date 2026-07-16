import React from 'react'
import { api } from '../api/client.js'
import { useApi } from '../lib.js'
import { IconFreeze } from './icons.jsx'

const THEMES = {
  teal: 'linear-gradient(135deg,#0A6E6E 0%,#084B4F 60%,#063B40 100%)',
  ink: 'linear-gradient(135deg,#1D3238 0%,#12333A 55%,#0B2227 100%)',
}

function BankCard({ card }) {
  return (
    <div style={{ position: 'relative', aspectRatio: '1.62', maxWidth: 400, borderRadius: 18, background: THEMES[card.theme], color: '#fff', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-card)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 800, letterSpacing: 0.3 }}>South Coast Bank</p>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: card.theme === 'ink' ? 'var(--aqua)' : 'rgba(255,255,255,.75)' }}>{card.label}</p>
      </div>
      <div style={{ width: 42, height: 30, borderRadius: 6, background: 'linear-gradient(135deg,#FFC845,#E0A82E)' }} />
      <div>
        <p style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 700, letterSpacing: 2.5 }}>•••• •••• •••• {card.last4}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'rgba(255,255,255,.8)' }}>
          <span style={{ fontWeight: 700, letterSpacing: 0.8 }}>{card.holder}</span><span>EXP {card.expiry}</span>
        </div>
      </div>
      {card.frozen && (
        <div style={{ position: 'absolute', inset: 0, borderRadius: 18, background: 'rgba(6,59,64,.72)', backdropFilter: 'blur(3px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 15, fontWeight: 800 }}>
          <IconFreeze size={18} />Card frozen
        </div>
      )}
    </div>
  )
}

export function CardsPage({ isMobile, toast }) {
  const { data, loading, reload } = useApi(() => api.getCards(), [])
  const [busy, setBusy] = React.useState(null)

  const toggleFreeze = async (card) => {
    setBusy(card.id)
    await api.setCardFrozen(card.id, !card.frozen)
    setBusy(null)
    reload()
    toast(card.frozen ? `${card.label} unfrozen` : `${card.label} frozen instantly`)
  }

  const cols = { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 20 }

  return (
    <div className="page" style={{ maxWidth: 980, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>Your cards</h2>
      {loading && <div className="skeleton" style={{ height: 240 }} />}
      {!loading && (
        <div style={cols}>
          {data.map((card) => (
            <div key={card.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BankCard card={card} />
              <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 400, padding: '12px 16px', borderRadius: 12 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Freeze {card.label.toLowerCase()}</p>
                <button className={'switch' + (card.frozen ? ' on' : '')} disabled={busy === card.id} onClick={() => toggleFreeze(card)} aria-label="Freeze card">
                  <div className="knob" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && (
        <div style={{ ...cols, gap: 14 }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            <p className="card-header">Card services</p>
            <button className="row-btn" onClick={() => toast('A secure PIN change link was sent to your mobile')}>Change PIN<span style={{ color: 'var(--teal)' }}>›</span></button>
            <button className="row-btn" style={{ color: 'var(--neg)' }} onClick={() => toast("Card blocked. We'll call you within 10 minutes")}>Report lost or stolen<span>›</span></button>
            <button className="row-btn" onClick={() => toast("Open your phone's wallet app to finish setup")}>Add to Apple Pay / Google Pay<span style={{ color: 'var(--teal)' }}>›</span></button>
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <p className="card-header">Card limits</p>
            {data[0].limits.map((l) => (
              <div key={l.id} className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{l.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{l.detail}</p>
                </div>
                <button className="btn-outline" style={{ padding: '7px 13px', fontSize: 12.5 }} onClick={() => toast('Limit changes require a one-time SMS code')}>Change</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
