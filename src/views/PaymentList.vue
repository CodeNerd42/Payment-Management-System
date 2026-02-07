<script>
// @ts-nocheck
import { defineComponent } from 'vue'
import { convertToUSD } from '../utils/currency'

export default defineComponent({
  name: 'PaymentList',
  data() {
    return {
      filters: {
        status: 'All',
        category: 'All',
        user: 'All',
        search: ''
      }
    }
  },
  computed: {
    payments() {
      return this.$store.getters['payments/allPayments']
    },
    users() {
      return this.$store.getters['users/allUsers']
    },
    statuses() {
      return this.$store.getters['payments/statuses']
    },
    categories() {
      return this.$store.getters['payments/categories']
    },
    filteredPayments() {
     return this.payments.filter((payment) => {
        const matchesStatus = this.filters.status === 'All' || payment.status === this.filters.status
        const matchesCategory = this.filters.category === 'All' || payment.category === this.filters.category
        const matchesUser =
          this.filters.user === 'All' || payment.userId === this.filters.user || payment.userId === String(this.filters.user)
        const searchText = this.filters.search.trim().toLowerCase()
        const matchesSearch =
          !searchText ||
          payment.reference.toLowerCase().includes(searchText) ||
          payment.description.toLowerCase().includes(searchText)
        return matchesStatus && matchesCategory && matchesUser && matchesSearch
      })
    },
    metrics() {
      const totalUSD = this.payments.reduce((sum, payment) => {
        return sum + convertToUSD(payment.amount, payment.currency)
      }, 0)
      const pending = this.payments.filter((payment) => payment.status === 'Pending').length
      const failed = this.payments.filter((payment) => payment.status === 'Failed').length
      return { totalUSD, pending, failed }
    }
  },
  methods: {
    userName(userId) {
      return this.users.find((user) => user.id === userId)?.name || 'Unknown'
    },
    handleDelete(paymentId) {
      if (window.confirm('Delete this payment record?')) {
        this.$store.dispatch('payments/deletePayment', paymentId)
      }
    },
    statusClass(status) {
      return `status-pill ${status.toLowerCase()}`
    },
    convertToUSD
  }
})
</script>

<template>
  <section class="container">
    <div class="page-header">
      <div>
        <h1>Payment Operations</h1>
        <p>Monitor payment flows with status and category filters.</p>
      </div>
      <router-link class="button" to="/payments/new">Create Payment</router-link>
    </div>

    <div class="metrics">
      <div class="metric-card">
        <h3>Total Volume (USD)</h3>
        <p>${{ metrics.totalUSD.toFixed(2) }}</p>
      </div>
      <div class="metric-card">
        <h3>Pending Items</h3>
        <p>{{ metrics.pending }}</p>
      </div>
      <div class="metric-card">
        <h3>Failed Items</h3>
        <p>{{ metrics.failed }}</p>
      </div>
    </div>

    <div class="card">
      <div class="filters" role="region" aria-label="Payment filters">
        <div class="form-group">
          <label for="status">Status</label>
          <select id="status" v-model="filters.status">
            <option value="All">All</option>
            <option v-for="status in statuses" :key="status" :value="status">{{ status }}</option>
          </select>
        </div>
        <div class="form-group">
          <label for="category">Category</label>
          <select id="category" v-model="filters.category">
            <option value="All">All</option>
            <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
          </select>
        </div>
        <div class="form-group">
          <label for="user">User</label>
          <select id="user" v-model="filters.user">
            <option value="All">All</option>
            <option v-for="user in users" :key="user.id" :value="user.id">{{ user.name }}</option>
          </select>
        </div>
        <div class="form-group">
          <label for="search">Search</label>
          <input id="search" v-model="filters.search" type="text" placeholder="Reference or description" />
        </div>
      </div>

      <div style="overflow-x: auto;">
        <table class="table" aria-label="Payment list">
          <thead>
            <tr>
              <th scope="col">Reference</th>
              <th scope="col">User</th>
              <th scope="col">Amount</th>
              <th scope="col">USD Value</th>
              <th scope="col">Status</th>
              <th scope="col">Category</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="payment in filteredPayments" :key="payment.id">
              <td data-label="Reference">{{ payment.reference }}</td>
              <td data-label="User">{{ userName(payment.userId) }}</td>
              <td data-label="Amount">{{ payment.currency }} {{ payment.amount.toFixed(2) }}</td>
              <td data-label="USD Value">${{ convertToUSD(payment.amount, payment.currency).toFixed(2) }}</td>
              <td data-label="Status"><span :class="statusClass(payment.status)">{{ payment.status }}</span></td>
              <td data-label="Category">{{ payment.category }}</td>
              <td data-label="Actions">
                <div class="button-group">
                  <router-link class="button ghost" :to="`/payments/${payment.id}`">View</router-link>
                  <router-link class="button ghost" :to="`/payments/${payment.id}/edit`">Edit</router-link>
                  <button class="button secondary" type="button" @click="handleDelete(payment.id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="!filteredPayments.length" class="empty-state">No matching payments.</div>
    </div>
  </section>
</template>
