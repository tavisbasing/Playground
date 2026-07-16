import React from 'react'
import { api } from '../api/client.js'
import { useApi } from '../lib.js'

function Switch({ on, onToggle }) {
  return (
    <button className={'switch' + (on ? ' on' : '')} onClick={onToggle} aria-pressed={on}>
      <div className="knob" />
    </button>
  )
}

export function ProfilePage({ onLogout, toast }) {
  const { data: customer } = useApi(() => api.getCustomer(), [])
  const [prefs, setPrefs] = React.useState({ biometrics: true, paymentNotifications: true })

  React.useEffect(() => {
    if (customer) setPrefs(customer.preferences)
  }, [customer])

  const toggle = (key) => {
    const next = { ...prefs, [key]: !prefs[key] }
    setPrefs(next)
    api.updatePreferences(next)
  }

  if (!customer) return <div className="page"><div className="skeleton" style={{ height: 300, maxWidth: 640, margin: '0 auto' }} /></div>

  return (
    <div className="page" style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, borderRadius: 18, padding: 20 }}>
        <div style={{ width: 60, height: 60, flex: 'none', borderRadius: '50%', background: 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, fontWeight: 800 }}>{customer.initials}</div>
        <div>
          <p style={{ margin: '0 0 2px', fontSize: 19, fontWeight: 800 }}>{customer.firstName} {customer.lastName}</p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>Member since {customer.memberSince} · Customer no. {customer.customerNumber}</p>
        </div>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <p className="card-header">Contact details</p>
        <div className="row" style={{ justifyContent: 'space-between' }}><p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>Mobile</p><p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{customer.mobile}</p></div>
        <div className="row" style={{ justifyContent: 'space-between' }}><p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>Email</p><p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{customer.email}</p></div>
        <div className="row" style={{ justifyContent: 'space-between', borderBottom: 'none' }}><p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>Address</p><p style={{ margin: 0, fontSize: 14, fontWeight: 700, textAlign: 'right' }}>{customer.address}</p></div>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <p className="card-header">Security &amp; preferences</p>
        <div className="row" style={{ justifyContent: 'space-between', padding: '13px 18px' }}>
          <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>Face ID / fingerprint login</p>
          <Switch on={prefs.biometrics} onToggle={() => toggle('biometrics')} />
        </div>
        <div className="row" style={{ justifyContent: 'space-between', padding: '13px 18px' }}>
          <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>Payment notifications</p>
          <Switch on={prefs.paymentNotifications} onToggle={() => toggle('paymentNotifications')} />
        </div>
        <button className="row-btn" onClick={() => toast('Password changes require your one-time SMS code')}>Change password<span style={{ color: 'var(--teal)' }}>›</span></button>
      </div>
      <button onClick={onLogout} style={{ padding: 14, border: '1.5px solid var(--neg)', borderRadius: 12, background: '#fff', color: 'var(--neg)', fontSize: 15, fontWeight: 700 }}>Log out</button>
    </div>
  )
}
