<script>
// @ts-nocheck
import { defineComponent } from 'vue'
import { required, isEmail } from '../utils/validators'

export default defineComponent({
  name: 'UserForm',
  data() {
    return {
      form: {
        name: '',
        email: '',
        role: ''
      },
      errors: {
        name: '',
        email: ''
      }
    }
  },
  computed: {
    roles() {
      return this.$store.getters['users/roles']
    },
    userId() {
      return this.$route.params.id
    },
    existingUser() {
      return this.$store.getters['users/userById'](this.userId)
    }
  },
  watch: {
    existingUser: {
      handler(user) {
        if (user) {
          this.form.name = user.name
          this.form.email = user.email
          this.form.role = user.role
        }
      },
      immediate: true
    }
  },
  mounted() {
    // Initialize form with default role if creating new user
    if (!this.existingUser) {
      this.form.role = this.roles[0]
    }
  },
  methods: {
    validate() {
      this.errors.name = required(this.form.name) ? '' : 'Name is required.'
      this.errors.email = isEmail(this.form.email) ? '' : 'Enter a valid email.'
      return !this.errors.name && !this.errors.email
    },
    handleSubmit() {
      if (!this.validate()) return

      if (this.existingUser) {
        this.$store.dispatch('users/updateUser', { id: this.userId, ...this.form })
      } else {
        this.$store.dispatch('users/createUser', { ...this.form })
      }

      this.$router.push('/users')
    }
  }
})
</script>

<template>
  <section class="container">
    <div class="page-header">
      <div>
        <h1>{{ existingUser ? 'Edit User' : 'Create User' }}</h1>
        <p>Capture user details for traceable payment operations.</p>
      </div>
      <router-link class="button secondary" to="/users">Back to list</router-link>
    </div>

    <div class="card">
      <form class="form" @submit.prevent="handleSubmit" novalidate>
        <div class="form-group">
          <label for="name">Full name</label>
          <input id="name" v-model="form.name" type="text" autocomplete="name" required />
          <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="email">Work email</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" required />
          <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
        </div>

        <div class="form-group">
          <label for="role">Role</label>
          <select id="role" v-model="form.role" required>
            <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
          </select>
        </div>

        <div class="button-group">
          <button class="button" type="submit">Save User</button>
          <router-link class="button secondary" to="/users">Cancel</router-link>
        </div>
      </form>
    </div>
  </section>
</template>
