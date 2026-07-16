import React from 'react'
import { api } from '../api/client.js'
import { greeting } from '../lib.js'
import { Logo, IconLock, IconFace, IconBackspace } from './icons.jsx'

export function DesktopLogin({ onLogin }) {
  const [busy, setBusy] = React.useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const { customer } = await api.loginWithPassword()
    onLogin(customer)
  }
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fff' }}>
      <div style={{ flex: 1.1, position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#084B4F 0%,#063B40 55%,#052E33 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px 56px' }}>
        <div style={{ position: 'absolute', right: -120, top: -120, width: 420, height: 420, borderRadius: '50%', border: '64px solid rgba(53,196,181,.12)' }} />
        <div style={{ position: 'absolute', left: -80, bottom: -140, width: 340, height: 340, borderRadius: '50%', border: '48px solid rgba(255,200,69,.10)' }} />
        <div style={{ position: 'relative' }}><Logo width={240} /></div>
        <div style={{ position: 'relative' }}>
          <h1 style={{ margin: '0 0 14px', fontSize: 44, lineHeight: 1.12, fontWeight: 800, color: '#fff', letterSpacing: -0.5, textWrap: 'pretty' }}>Banking that puts you first.</h1>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: 'rgba(255,255,255,.72)', maxWidth: 420 }}>Check balances, move money and manage your cards — all in one secure place.</p>
        </div>
        <p style={{ position: 'relative', margin: 0, fontSize: 13, color: 'rgba(255,255,255,.45)' }}>South Coast Bank · Internet Banking</p>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <form onSubmit={submit} style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 800, letterSpacing: -0.3 }}>Log in</h2>
            <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)' }}>Welcome back. Enter your details to continue.</p>
          </div>
          <label className="field">Customer number<input type="text" placeholder="e.g. 21804563" /></label>
          <label className="field">Password<input type="password" placeholder="••••••••" /></label>
          <button type="submit" className="btn-primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in securely'}</button>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Register</a>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '12px 14px', background: 'var(--bg)', borderRadius: 10 }}>
            <span style={{ color: 'var(--teal)', flex: 'none', marginTop: 1 }}><IconLock size={18} /></span>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: 'var(--muted)' }}>We'll never ask for your password by phone or email. Always check the address bar before logging in.</p>
          </div>
        </form>
      </div>
    </div>
  )
}

export function MobileLogin({ onLogin }) {
  const [pin, setPin] = React.useState('')
  const timer = React.useRef()

  const finish = async (viaBio) => {
    const { customer } = viaBio ? await api.loginWithBiometrics() : await api.loginWithPin(pin)
    onLogin(customer)
  }
  const tap = (d) => {
    setPin((p) => {
      if (p.length >= 4) return p
      const np = p + d
      if (np.length === 4) {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => finish(false), 320)
      }
      return np
    })
  }
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const keyStyle = { height: 64, border: 'none', borderRadius: 16, background: 'rgba(255,255,255,.10)', color: '#fff', fontSize: 24, fontWeight: 600 }
  const ghostKey = { ...keyStyle, background: 'transparent' }
  const dot = (on) => ({ width: 14, height: 14, borderRadius: '50%', background: on ? '#fff' : 'rgba(255,255,255,.28)' })

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(170deg,#084B4F 0%,#063B40 60%,#052E33 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '56px 28px 36px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, width: '100%' }}>
        <Logo width={220} />
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 4px', fontSize: 24, fontWeight: 800, color: '#fff' }}>{greeting()}, Sarah</p>
          <p style={{ margin: 0, fontSize: 15, color: 'rgba(255,255,255,.65)' }}>Enter your 4-digit PIN</p>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[1, 2, 3, 4].map((n) => <div key={n} style={dot(pin.length >= n)} />)}
        </div>
      </div>
      <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button key={n} style={keyStyle} onClick={() => tap(String(n))}>{n}</button>
          ))}
          <button style={{ ...ghostKey, color: 'var(--aqua)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => { setPin('····'); setTimeout(() => finish(true), 400) }} aria-label="Log in with Face ID"><IconFace size={30} /></button>
          <button style={keyStyle} onClick={() => tap('0')}>0</button>
          <button style={{ ...ghostKey, color: 'rgba(255,255,255,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setPin((p) => p.slice(0, -1))} aria-label="Delete digit"><IconBackspace size={26} /></button>
        </div>
        <button style={{ border: 'none', background: 'transparent', color: 'rgba(255,255,255,.55)', fontSize: 14, fontWeight: 600, padding: 8 }}>Forgot PIN?</button>
      </div>
    </div>
  )
}
