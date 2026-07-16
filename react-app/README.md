# South Coast Bank — React App (mocked data)

A working React implementation of the South Coast Bank design prototype. All data
comes from a mock API layer with simulated latency, structured so the real
external API suite can be swapped in without touching the UI.

## Run it

```bash
npm install
npm run dev
```

Resize the browser across **768px** to switch between the mobile app experience
(PIN/Face ID login, bottom tab bar) and the desktop portal (password login, sidebar).
Any PIN or password logs you in.

## Structure

```
src/
  main.jsx                 Entry point
  App.jsx                  Auth + route state, responsive shell composition
  styles.css               Design tokens (CSS custom props) + shared classes
  lib.js                   fmt (AUD), useIsMobile, greeting, useApi fetch hook
  api/
    client.js              ★ Mock API client — the ONLY data seam
    mockData.js            Sample customers/accounts/transactions/cards/payees
  components/
    icons.jsx              Logo + all SVG icons
    Login.jsx              DesktopLogin (password), MobileLogin (PIN pad + biometric)
    Shell.jsx              Sidebar, topbars, bottom nav, Toast
    Accounts.jsx           AccountsPage + AccountDetailPage
    Cards.jsx              Card visuals, freeze, services, limits
    Transactions.jsx       Search + account filter chips
    Payments.jsx           Pay someone / PayID / BPAY / Scheduled / Payees + receipt
    Profile.jsx            Contact details, security prefs, logout
```

## Wiring the real API

Everything the UI needs goes through `src/api/client.js`. Each method maps to an
expected endpoint on your external API suite:

| Mock method              | Real endpoint (suggested)                     |
| ------------------------ | --------------------------------------------- |
| loginWithPassword        | POST /auth/login                              |
| loginWithPin             | POST /auth/pin                                |
| loginWithBiometrics      | device keystore → same session token          |
| getAccounts / getAccount | GET /accounts, GET /accounts/{id}             |
| getTransactions          | GET /transactions?account=&q=                 |
| getCards                 | GET /cards                                    |
| setCardFrozen            | PUT /cards/{id}/freeze                        |
| getPayees                | GET /payees                                   |
| getScheduledPayments     | GET /payments/scheduled                       |
| resolvePayId             | GET /payid/resolve?id= (use before confirm)   |
| createPayment            | POST /payments (kind: pay/payid/bpay)         |
| getCustomer              | GET /customer                                 |
| updatePreferences        | PUT /customer/preferences                     |

Replace each function body with a `fetch()`; keep the return shapes (see
`mockData.js` for the expected fields) or adapt the components.

Every toast message marks a stub where a real flow belongs (OTP modal, PIN
change, lost/stolen report, wallet provisioning, limit changes, add payee).

## Notes for production

- Swap the placeholder logo (`components/icons.jsx → Logo`) for the licensed brand asset.
- Add a router (React Router / TanStack) if you need deep links; route state is
  currently a single `useState` in `App.jsx` to keep the seam obvious.
- Auth is mocked: any credentials succeed. Wire real session/token handling.
- Design tokens live as CSS custom properties in `styles.css`.
