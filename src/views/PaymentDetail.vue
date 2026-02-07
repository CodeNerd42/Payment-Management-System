<script>
// @ts-nocheck
import { defineComponent } from 'vue'
import { convertToUSD } from '../utils/currency'

export default defineComponent({
  name: 'PaymentDetail',
  computed: {
    payment() {
      return this.$store.getters['payments/paymentById'](this.$route.params.id)
    },
    user() {
      return this.$store.getters['users/userById'](this.payment?.userId)
    },
    usdValue() {
      if (!this.payment) return 0
      return convertToUSD(this.payment.amount, this.payment.currency)
    }
  },
  methods: {
    statusClass(status) {
      return `status-pill ${status.toLowerCase()}`
    }
  }
})
</script>

<template>
  <section class="container">
    <div class="page-header">
      <div>
        <h1>Payment Details</h1>
        <p v-if="payment">Tracking record for {{ payment.reference }}.</p>
      </div>
      <router-link class="button secondary" to="/payments">Back to list</router-link>
    </div>

    <div v-if="!payment" class="card empty-state">Payment not found.</div>

    <div v-else class="grid two">
      <div class="card">
        <h2>Payment Summary</h2>
        <p><strong>Status:</strong> <span :class="statusClass(payment.status)">{{ payment.status }}</span></p>
        <p><strong>Amount:</strong> {{ payment.currency }} {{ payment.amount.toFixed(2) }}</p>
        <p><strong>USD Value:</strong> ${{ usdValue.toFixed(2) }}</p>
        <p><strong>Category:</strong> {{ payment.category }}</p>
        <p><strong>Method:</strong> {{ payment.method }}</p>
        <p><strong>Date:</strong> {{ payment.date }}</p>
        <p><strong>Reference:</strong> {{ payment.reference }}</p>
      </div>

      <div class="card">
        <h2>Assigned User</h2>
        <p><strong>Name:</strong> {{ user?.name || 'Unassigned' }}</p>
        <p><strong>Email:</strong> {{ user?.email || 'N/A' }}</p>
        <p><strong>Role:</strong> {{ user?.role || 'N/A' }}</p>
        <div class="form-group">
          <label>Description</label>
          <p>{{ payment.description }}</p>
        </div>
        <router-link class="button" :to="`/payments/${payment.id}/edit`">Edit Payment</router-link>
      </div>
    </div>
  </section>
</template>
