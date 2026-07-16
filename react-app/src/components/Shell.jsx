import React from 'react'
import { Logo, IconHome, IconCard, IconTxn, IconPay, IconUser, IconEye, IconLogout } from './icons.jsx'

const NAV = [
  { key: 'accounts', label: 'Accounts', mLabel: 'Accounts', Icon: IconHome },
  { key: 'cards', label: 'Cards', mLabel: 'Cards', Icon: IconCard },
  { key: 'payments', label: 'Payments', mLabel: 'Pay', Icon: IconPay },
  { key: 'transactions', label: 'Transactions', mLabel: 'Activity', Icon: IconTxn },
  { key: 'profile', label: 'Profile', mLabel: 'Profile', Icon: IconUser },
]

const TITLES = { accounts: 'Accounts', detail: 'Account details', cards: 'Cards', transactions: 'Transactions', payments: 'Payments', profile: 'Profile' }

export function Sidebar({ route, onNav, onLogout }) {
  const activeKey = route === 'detail' ? 'accounts' : route
  const order = ['accounts', 'cards', 'transactions', 'payments', 'profile']
  return (
    <nav style={{ width: 256, flex: 'none', background: 'linear-gradient(180deg,#084B4F,#063B40)', display: 'flex', flexDirection: 'column', padding: '24px 16px', gap: 6, position: 'sticky', top: 0, height: '100vh' }}>
      <div style={{ margin: '2px 6px 24px' }}><Logo width={210} /></div>
      {order.map((key) => {
        const item = NAV.find((n) => n.key === key)
        const active = activeKey === key
        return (
          <button key={key} onClick={() => onNav(key)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 14px',
              border: 'none', borderRadius: 10, textAlign: 'left', fontSize: 15, fontWeight: 600,
              background: active ? 'rgba(255,255,255,.16)' : 'transparent',
              color: active ? '#fff' : 'rgba(255,255,255,.72)',
            }}>
            <item.Icon size={20} />{item.label}
          </button>
        )
      })}
      <div style={{ flex: 1 }} />
      <button onClick={onLogout} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 14px', border: 'none', borderRadius: 10, background: 'transparent', color: 'rgba(255,255,255,.6)', fontSize: 15, fontWeight: 600, textAlign: 'left' }}>
        <IconLogout size={20} />Log out
      </button>
    </nav>
  )
}

export function DesktopTopbar({ route, hide, onToggleHide, customer }) {
  return (
    <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 36px', background: '#fff', borderBottom: '1px solid var(--border-card)', position: 'sticky', top: 0, zIndex: 5 }}>
      <p style={{ margin: 0, fontSize: 18, fontWeight: 800, letterSpacing: -0.2 }}>{TITLES[route]}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button className="btn-outline" onClick={onToggleHide} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px' }}>
          <IconEye size={17} />{hide ? 'Show balances' : 'Hide balances'}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>{customer.initials}</div>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{customer.firstName} {customer.lastName}</p>
        </div>
      </div>
    </header>
  )
}

export function MobileTopbar({ onToggleHide, onLogout }) {
  const iconBtn = { width: 38, height: 38, border: 'none', borderRadius: '50%', background: 'rgba(255,255,255,.12)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }
  return (
    <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: 'var(--deep)', position: 'sticky', top: 0, zIndex: 5 }}>
      <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>South Coast Bank</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button style={iconBtn} onClick={onToggleHide} aria-label="Hide balances"><IconEye size={18} /></button>
        <button style={iconBtn} onClick={onLogout} aria-label="Log out"><IconLogout size={18} /></button>
      </div>
    </header>
  )
}

export function BottomNav({ route, onNav }) {
  const activeKey = route === 'detail' ? 'accounts' : route
  return (
    <nav style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 10, display: 'flex', background: '#fff', borderTop: '1px solid rgba(18,51,58,.10)', padding: '8px 4px calc(10px + env(safe-area-inset-bottom))' }}>
      {NAV.map(({ key, mLabel, Icon }) => (
        <button key={key} onClick={() => onNav(key)}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '6px 0', border: 'none', background: 'transparent', color: activeKey === key ? 'var(--teal)' : '#6B8288', fontSize: 10.5, fontWeight: 700 }}>
          <Icon size={22} />{mLabel}
        </button>
      ))}
    </nav>
  )
}

export function Toast({ message }) {
  if (!message) return null
  return (
    <div style={{ position: 'fixed', left: '50%', bottom: 96, transform: 'translateX(-50%)', zIndex: 50, background: 'var(--ink)', color: '#fff', padding: '12px 20px', borderRadius: 99, fontSize: 13.5, fontWeight: 600, boxShadow: '0 8px 24px rgba(18,51,58,.3)', animation: 'toastIn .25s ease', whiteSpace: 'nowrap', maxWidth: '90vw', overflow: 'hidden', textOverflow: 'ellipsis' }}>
      {message}
    </div>
  )
}
