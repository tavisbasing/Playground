// Mock data — mirrors the shapes the real external API suite should return.
export const customer = {
  id: 'cus_001',
  customerNumber: '21804563',
  firstName: 'Sarah',
  lastName: 'Mitchell',
  initials: 'SM',
  memberSince: 2019,
  mobile: '0412 883 291',
  email: 'sarah.mitchell@email.com',
  address: '14 Seaview Pde, Cronulla NSW 2230',
  preferences: { biometrics: true, paymentNotifications: true },
}

export const accounts = [
  { id: 'ev', type: 'transaction', tag: 'EV', name: 'Everyday Account', bsb: '813-482', number: '3084 2291', balance: 4382.16, available: 4382.16, sub: 'BSB 813-482 · Acct 3084 2291', iconBg: '#EAF2F1', iconCol: '#0A6E6E' },
  { id: 'sv', type: 'savings', tag: 'SV', name: 'Bonus Saver', rate: 4.85, balance: 18940.55, sub: '4.85% p.a. variable', iconBg: '#E4F5EE', iconCol: '#1E7B4F' },
  { id: 'td', type: 'term-deposit', tag: 'TD', name: 'Term Deposit', rate: 4.7, maturity: '2026-10-12', balance: 25000.0, sub: '4.70% p.a. · matures 12 Oct 2026', iconBg: '#FFF4DC', iconCol: '#9A7218' },
  { id: 'hl', type: 'home-loan', tag: 'HL', name: 'Home Loan', rate: 5.99, balance: -412380.22, sub: '5.99% p.a. variable · BSB 813-482', iconBg: '#EDEFF5', iconCol: '#41507A' },
  { id: 'cc', type: 'credit-card', tag: 'CC', name: 'Low Rate Credit Card', balance: -1246.78, creditLimit: 6000, available: 4753.22, sub: 'Available $4,753.22 of $6,000 limit', iconBg: '#FDF3F2', iconCol: '#C4453C' },
]

export const transactions = [
  { id: 't01', date: 'Fri 11 Jul', merchant: 'Woolworths Metro', category: 'Groceries', amount: -34.82, accountId: 'ev' },
  { id: 't02', date: 'Fri 10 Jul', merchant: 'Salary — Tech127 Pty Ltd', category: 'Income', amount: 3481.2, accountId: 'ev' },
  { id: 't03', date: 'Fri 10 Jul', merchant: 'Transfer to Bonus Saver', category: 'Transfer', amount: -500.0, accountId: 'ev' },
  { id: 't04', date: 'Thu 9 Jul', merchant: '7-Eleven Fuel Cronulla', category: 'Transport', amount: -68.4, accountId: 'ev' },
  { id: 't05', date: 'Thu 9 Jul', merchant: 'Menulog', category: 'Eating out', amount: -42.6, accountId: 'cc' },
  { id: 't06', date: 'Wed 8 Jul', merchant: 'Chemist Warehouse', category: 'Health', amount: -27.95, accountId: 'ev' },
  { id: 't07', date: 'Tue 7 Jul', merchant: 'Opal Top Up', category: 'Transport', amount: -40.0, accountId: 'ev' },
  { id: 't08', date: 'Mon 6 Jul', merchant: 'AGL Energy — BPAY', category: 'Bills', amount: -186.32, accountId: 'ev' },
  { id: 't09', date: 'Sun 5 Jul', merchant: 'Bunnings Warehouse', category: 'Home', amount: -114.28, accountId: 'cc' },
  { id: 't10', date: 'Sat 4 Jul', merchant: 'Netflix', category: 'Entertainment', amount: -18.99, accountId: 'cc' },
  { id: 't11', date: 'Fri 3 Jul', merchant: 'Telstra', category: 'Bills', amount: -65.0, accountId: 'ev' },
  { id: 't12', date: 'Thu 2 Jul', merchant: 'Coles Miranda', category: 'Groceries', amount: -127.43, accountId: 'ev' },
  { id: 't13', date: 'Wed 1 Jul', merchant: 'Interest earned', category: 'Interest', amount: 74.31, accountId: 'sv' },
  { id: 't14', date: 'Wed 1 Jul', merchant: 'Loan repayment', category: 'Home loan', amount: -2648.0, accountId: 'hl' },
]

export const cards = [
  {
    id: 'card_debit', scheme: 'Visa Debit', label: 'Visa Debit', last4: '4821',
    holder: 'SARAH J MITCHELL', expiry: '08/29', frozen: false, theme: 'teal',
    limits: [
      { id: 'atm', name: 'ATM withdrawals', detail: '$1,000 per day' },
      { id: 'tap', name: 'Tap and pay', detail: '$200 per transaction' },
      { id: 'online', name: 'Online purchases', detail: '$5,000 per day' },
    ],
  },
  {
    id: 'card_credit', scheme: 'Visa Credit', label: 'Low Rate Credit', last4: '7710',
    holder: 'SARAH J MITCHELL', expiry: '03/28', frozen: false, theme: 'ink',
    limits: [
      { id: 'atm', name: 'Cash advances', detail: '$500 per day' },
      { id: 'tap', name: 'Tap and pay', detail: '$200 per transaction' },
      { id: 'online', name: 'Online purchases', detail: '$5,000 per day' },
    ],
  },
]

export const payees = [
  { id: 'p1', name: 'Jess Thompson', detail: 'BSB 062-000 · Acct 1194 8822' },
  { id: 'p2', name: 'Marcus Lee', detail: 'PayID · 0412 883 291' },
  { id: 'p3', name: 'Strata Plan 8821', detail: 'BSB 082-441 · Acct 5520 1187' },
  { id: 'p4', name: 'Mum', detail: 'PayID · lyn.mitchell@email.com' },
]

export const scheduledPayments = [
  { id: 's1', name: 'Rent — Ray White Cronulla', amount: 620.0, frequency: 'Weekly', next: 'Fri 17 Jul' },
  { id: 's2', name: 'F45 Training Caringbah', amount: 64.9, frequency: 'Fortnightly', next: 'Mon 20 Jul' },
  { id: 's3', name: 'Telstra — BPAY', amount: 65.0, frequency: 'Monthly', next: 'Mon 3 Aug' },
  { id: 's4', name: 'Car loan repayment', amount: 412.5, frequency: 'Monthly', next: 'Sat 15 Aug' },
]

export const accountLabels = { ev: 'Everyday', sv: 'Bonus Saver', td: 'Term Deposit', hl: 'Home Loan', cc: 'Credit Card' }
