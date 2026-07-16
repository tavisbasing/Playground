import React from 'react'
import { useIsMobile } from './lib.js'
import { DesktopLogin, MobileLogin } from './components/Login.jsx'
import { Sidebar, DesktopTopbar, MobileTopbar, BottomNav, Toast } from './components/Shell.jsx'
import { AccountsPage, AccountDetailPage } from './components/Accounts.jsx'
import { CardsPage } from './components/Cards.jsx'
import { TransactionsPage } from './components/Transactions.jsx'
import { PaymentsPage } from './components/Payments.jsx'
import { ProfilePage } from './components/Profile.jsx'

export default function App() {
  const isMobile = useIsMobile()
  const [customer, setCustomer] = React.useState(null) // null = logged out
  const [route, setRoute] = React.useState('accounts') // accounts | detail | cards | transactions | payments | profile
  const [accountId, setAccountId] = React.useState(null)
  const [payTab, setPayTab] = React.useState('pay')
  const [hide, setHide] = React.useState(false)
  const [toastMsg, setToastMsg] = React.useState('')
  const toastTimer = React.useRef()

  const toast = (msg) => {
    clearTimeout(toastTimer.current)
    setToastMsg(msg)
    toastTimer.current = setTimeout(() => setToastMsg(''), 2600)
  }

  const mask = (str) => (hide ? '••••••' : str)
  const nav = (r) => { setRoute(r); if (r === 'payments') setPayTab('pay') }
  const logout = () => { setCustomer(null); setRoute('accounts') }

  if (!customer) {
    return isMobile
      ? <MobileLogin onLogin={setCustomer} />
      : <DesktopLogin onLogin={setCustomer} />
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {!isMobile && <Sidebar route={route} onNav={nav} onLogout={logout} />}
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {!isMobile && <DesktopTopbar route={route} hide={hide} onToggleHide={() => setHide(!hide)} customer={customer} />}
        {isMobile && <MobileTopbar onToggleHide={() => setHide(!hide)} onLogout={logout} />}
        <div style={{ flex: 1, padding: isMobile ? '18px 16px 108px' : '30px 36px 48px' }}>
          {route === 'accounts' && (
            <AccountsPage isMobile={isMobile} mask={mask} onNav={nav}
              onOpenAccount={(id) => { setAccountId(id); setRoute('detail') }}
              onBpay={() => { setPayTab('bpay'); setRoute('payments') }} />
          )}
          {route === 'detail' && (
            <AccountDetailPage accountId={accountId} mask={mask} onBack={() => setRoute('accounts')} onNav={nav} toast={toast} />
          )}
          {route === 'cards' && <CardsPage isMobile={isMobile} toast={toast} />}
          {route === 'transactions' && <TransactionsPage mask={mask} />}
          {route === 'payments' && <PaymentsPage key={payTab} initialTab={payTab} toast={toast} />}
          {route === 'profile' && <ProfilePage onLogout={logout} toast={toast} />}
        </div>
        {isMobile && <BottomNav route={route} onNav={nav} />}
      </main>
      <Toast message={toastMsg} />
    </div>
  )
}
