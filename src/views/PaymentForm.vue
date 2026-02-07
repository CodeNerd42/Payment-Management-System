<script>
// @ts-nocheck
import { defineComponent } from 'vue'
import { required, isPositiveNumber, isWithinRange } from '../utils/validators'
import { convertToUSD } from '../utils/currency'

export default defineComponent({
  name: 'PaymentForm',
  data() {
    return {
      form: {
        userId: '',
        amount: '',
        currency: '',
        status: '',
        category: '',
        method: '',
        reference: '',
        description: '',
        date: new Date().toISOString().slice(0, 10)
      },
      errors: {
        userId: '',
        amount: '',
        reference: ''
      }
    }
  },
  computed: {
    users() {
      return this.$store.getters['users/allUsers']
    },
    statuses() {
      return this.$store.getters['payments/statuses']
    },
    categories() {
      return this.$store.getters['payments/categories']
    },
    currencies() {
      return this.$store.getters['payments/currencies']
    },
    methods() {
      return this.$store.getters['payments/methods']
    },
    paymentId() {
      return this.$route.params.id
    },
    existingPayment() {
      return this.$store.getters['payments/paymentById'](this.paymentId)
    },
    nextReference() {
      return this.$store.getters['payments/nextReference']
    },
    usdValue() {
      if (!this.form.amount || isNaN(Number(this.form.amount))) return 0
      return convertToUSD(Number(this.form.amount), this.form.currency)
    }
  },
  watch: {
    existingPayment: {
      handler(payment) {
        if (payment) {
          this.form.userId = payment.userId
          this.form.amount = payment.amount
          this.form.currency = payment.currency
          this.form.status = payment.status
          this.form.category = payment.category
          this.form.method = payment.method
          this.form.reference = payment.reference
          this.form.description = payment.description
          this.form.date = payment.date
        } else {
          // Auto-generate reference for new payment
          this.form.reference = this.nextReference
        }
      },
      immediate: true
    }
  },
  mounted() {
    // Initialize form with default values
    if (!this.existingPayment) {
      this.form.currency = this.currencies[0]
      this.form.status = this.statuses[0]
      this.form.category = this.categories[0]
      this.form.method = this.methods[0]
      this.form.reference = this.nextReference
    }
  },
  methods: {
    validate() {
      this.errors.userId = required(this.form.userId) ? '' : 'Assign a user.'
      this.errors.amount = isPositiveNumber(this.form.amount) ? '' : 'Amount must be greater than 0.'
      if (!this.errors.amount && !isWithinRange(this.form.amount, 1, 1000000)) {
        this.errors.amount = 'Amount must be between 1 and 1,000,000.'
      }
      this.errors.reference = required(this.form.reference) ? '' : 'Reference is required.'
      return !this.errors.userId && !this.errors.amount && !this.errors.reference
    },
    handleSubmit() {
      if (!this.validate()) return

      const payload = {
        userId: this.form.userId,
        amount: Number(this.form.amount),
        currency: this.form.currency,
        status: this.form.status,
        category: this.form.category,
        method: this.form.method,
        reference: this.form.reference.trim(),
        description: this.form.description.trim(),
        date: this.form.date
      }

      if (this.existingPayment) {
        this.$store.dispatch('payments/updatePayment', { id: this.paymentId, ...payload })
      } else {
        this.$store.dispatch('payments/createPayment', payload)
      }

      this.$router.push('/payments')
    }
  }
})
</script>

<template>
  <section class="container">
    <div class="page-header">
      <div>
        <h1>{{ existingPayment ? 'Update Payment' : 'Create Payment' }}</h1>
        <p>Capture payment records with full audit details.</p>
      </div>
      <router-link class="button secondary" to="/payments">Back to list</router-link>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="handleSubmit" novalidate>
        <div class="form-group">
          <label for="user">Assign user</label>
          <select id="user" v-model="form.userId" required>
            <option :disabled="true" :selected="!form.userId" value="">Select a user</option>
            <option v-for="user in users" :key="user.id" :value="user.id">{{ user.name }}</option>
          </select>
          <span v-if="errors.userId" class="error-text">{{ errors.userId }}</span>
        </div>

        <div class="grid two">
          <div class="form-group">
            <label for="amount">Amount</label>
            <input id="amount" v-model="form.amount" type="number" min="1" step="0.01" required />
            <span v-if="errors.amount" class="error-text">{{ errors.amount }}</span>
            <span v-else-if="form.amount && form.currency !== 'USD'" style="color: var(--purple-600); font-size: 0.85rem;">
              ≈ ${{ usdValue.toFixed(2) }} USD
            </span>
          </div>
          <div class="form-group">
            <label for="currency">Currency</label>
            <select id="currency" v-model="form.currency">
              <option v-for="currency in currencies" :key="currency" :value="currency">{{ currency }}</option>
            </select>
          </div>
        </div>

        <div class="grid two">
          <div class="form-group">
            <label for="status">Status</label>
            <select id="status" v-model="form.status">
              <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
            </select>
          </div>
          <div class="form-group">
            <label for="category">Category</label>
            <select id="category" v-model="form.category">
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
          </div>
        </div>

        <div class="grid two">
          <div class="form-group">
            <label for="method">Method</label>
            <select id="method" v-model="form.method">
              <option v-for="method in methods" :key="method" :value="method">{{ method }}</option>
            </select>
          </div>
          <div class="form-group">
            <label for="date">Payment date</label>
            <input id="date" v-model="form.date" type="date" required />
          </div>
        </div>

        <div class="form-group">
          <label for="reference">Reference <span style="color: var(--purple-600); font-size: 0.85rem;">(Auto-generated)</span></label>
          <input id="reference" v-model="form.reference" type="text" readonly style="background: var(--purple-50); cursor: not-allowed;" />
          <span v-if="errors.reference" class="error-text">{{ errors.reference }}</span>
        </div>

        <div class="form-group">
          <label for="description">Description</label>
          <textarea id="description" v-model="form.description" placeholder="Add notes for audit trail"></textarea>
        </div>

        <div class="button-group">
          <button class="button" type="submit">Save Payment</button>
          <router-link class="button secondary" to="/payments">Cancel</router-link>
        </div>
      </form>
    </div>
  </section>
</template>
