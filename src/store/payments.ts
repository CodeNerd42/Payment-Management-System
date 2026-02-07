import { convertToUSD } from '../utils/currency'

export interface Payment {
  id: string
  userId: string
  amount: number
  currency: string
  status: string
  category: string
  method: string
  reference: string
  description: string
  date: string
}

interface PaymentState {
  payments: Payment[]
  statuses: string[]
  categories: string[]
  currencies: string[]
  methods: string[]
}

const seedPayments: Payment[] = [
  {
    id: 'p1',
    userId: 'u1',
    amount: 1250,
    currency: 'USD',
    status: 'Completed',
    category: 'Subscription',
    method: 'Card',
    reference: 'INV-2026-0001',
    description: 'Enterprise plan renewal',
    date: '2026-01-12'
  },
  {
    id: 'p2',
    userId: 'u2',
    amount: 420.5,
    currency: 'EUR',
    status: 'Pending',
    category: 'Marketplace',
    method: 'Bank Transfer',
    reference: 'INV-2026-0002',
    description: 'Partner settlement',
    date: '2026-01-18'
  },
  {
    id: 'p3',
    userId: 'u3',
    amount: 89,
    currency: 'USD',
    status: 'Failed',
    category: 'Payout',
    method: 'Wallet',
    reference: 'INV-2026-0003',
    description: 'Creator payout attempt',
    date: '2026-01-22'
  }
]

const generateId = (): string => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

const generateReference = (payments: Payment[]): string => {
  const existingRefs = payments
    .map(p => p.reference)
    .filter(ref => ref.startsWith('INV-2026-'))
    .map(ref => parseInt(ref.split('-')[2]))
    .filter(num => !isNaN(num))
  
  const maxRef = existingRefs.length > 0 ? Math.max(...existingRefs) : 0
  const nextRef = maxRef + 1
  return `INV-2026-${String(nextRef).padStart(4, '0')}`
}

export default {
  namespaced: true,
  state: (): PaymentState => ({
    payments: [...seedPayments],
    statuses: ['Completed', 'Pending', 'Failed', 'Refunded'],
    categories: ['Subscription', 'Marketplace', 'Payout', 'Refund'],
    currencies: ['USD', 'EUR','INR'],
    methods: ['Card', 'Bank Transfer', 'Wallet']
  }),
  getters: {
    allPayments: (state: PaymentState): Payment[] => state.payments,
    paymentById: (state: PaymentState) => (id: string): Payment | undefined => state.payments.find((payment) => payment.id === id),
    statuses: (state: PaymentState): string[] => state.statuses,
    categories: (state: PaymentState): string[] => state.categories,
    currencies: (state: PaymentState): string[] => state.currencies,
    methods: (state: PaymentState): string[] => state.methods,
    nextReference: (state: PaymentState): string => generateReference(state.payments),
    totalVolumeUSD: (state: PaymentState): number => {
      return state.payments.reduce((sum, payment) => {
        return sum + convertToUSD(payment.amount, payment.currency)
      }, 0)
    }
  },
  mutations: {
    ADD_PAYMENT(state: PaymentState, payload: Omit<Payment, 'id'>): void {
      state.payments.push({ ...payload, id: generateId() })
    },
    UPDATE_PAYMENT(state: PaymentState, payload: Payment): void {
      const index = state.payments.findIndex((payment) => payment.id === payload.id)
      if (index !== -1) {
        state.payments.splice(index, 1, { ...payload })
      }
    },
    DELETE_PAYMENT(state: PaymentState, paymentId: string): void {
      state.payments = state.payments.filter((payment) => payment.id !== paymentId)
    }
  },
  actions: {
    createPayment({ commit }: any, payload: Omit<Payment, 'id'>): void {
      commit('ADD_PAYMENT', payload)
    },
    updatePayment({ commit }: any, payload: Payment): void {
      commit('UPDATE_PAYMENT', payload)
    },
    deletePayment({ commit }: any, paymentId: string): void {
      commit('DELETE_PAYMENT', paymentId)
    }
  }
}
