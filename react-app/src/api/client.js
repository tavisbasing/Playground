// Mock API client.
// This module is the ONLY seam between the UI and data. To go live, replace
// each function body with a fetch() to the real external API suite — the
// component layer never touches mock data directly.
import * as db from './mockData.js'

const LATENCY = 350
const delay = (ms = LATENCY) => new Promise((r) => setTimeout(r, ms))

// Mutable in-memory copies so the session feels real.
let cardsState = db.cards.map((c) => ({ ...c }))
let payeesState = [...db.payees]

export const api = {
  // --- Auth ---
  async loginWithPassword(customerNumber, password) {
    await delay(500)
    return { token: 'mock-token', customer: db.customer }
  },
  async loginWithPin(pin) {
    await delay(300)
    return { token: 'mock-token', customer: db.customer }
  },
  async loginWithBiometrics() {
    await delay(400)
    return { token: 'mock-token', customer: db.customer }
  },

  // --- Accounts ---
  async getAccounts() {
    await delay()
    return db.accounts
  },
  async getAccount(id) {
    await delay(200)
    return db.accounts.find((a) => a.id === id) || null
  },

  // --- Transactions ---
  async getTransactions({ accountId, query } = {}) {
    await delay()
    const q = (query || '').trim().toLowerCase()
    return db.transactions.filter(
      (t) =>
        (!accountId || accountId === 'all' || t.accountId === accountId) &&
        (!q || t.merchant.toLowerCase().includes(q))
    )
  },

  // --- Cards ---
  async getCards() {
    await delay()
    return cardsState
  },
  async setCardFrozen(cardId, frozen) {
    await delay(250)
    cardsState = cardsState.map((c) => (c.id === cardId ? { ...c, frozen } : c))
    return cardsState.find((c) => c.id === cardId)
  },

  // --- Payments ---
  async getPayees() {
    await delay()
    return payeesState
  },
  async getScheduledPayments() {
    await delay()
    return db.scheduledPayments
  },
  async resolvePayId(payId) {
    await delay(400)
    return { payId, registeredName: 'MOCK REGISTERED NAME' }
  },
  async createPayment({ kind, to, amount, fromAccountId, description }) {
    await delay(600)
    return {
      receiptNumber: '20260711-' + String(Math.floor(1000 + Math.random() * 9000)),
      kind, to, amount,
      fromAccountName: 'Everyday Account',
    }
  },

  // --- Profile ---
  async getCustomer() {
    await delay(200)
    return db.customer
  },
  async updatePreferences(prefs) {
    await delay(200)
    return { ...db.customer.preferences, ...prefs }
  },
}
