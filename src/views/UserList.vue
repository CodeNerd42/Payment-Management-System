<script>
// @ts-nocheck
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'UserList',
  computed: {
    users() {
      return this.$store.getters['users/allUsers']
    }
  },
  methods: {
    handleDelete(userId) {
      if (window.confirm('Delete this user? This will not remove their payments.')) {
        this.$store.dispatch('users/deleteUser', userId)
      }
    }
  }
})
</script>

<template>
  <section class="container">
    <div class="page-header">
      <div>
        <h1>User Management</h1>
        <p>Manage internal roles and access for payment workflows.</p>
      </div>
      <router-link class="button" to="/users/new">Add User</router-link>
    </div>

    <div class="card">
      <div style="overflow-x: auto;">
        <table class="table" aria-label="User list">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td data-label="Name">{{ user.name }}</td>
              <td data-label="Email">{{ user.email }}</td>
              <td data-label="Role">{{ user.role }}</td>
              <td data-label="Actions">
                <div class="button-group">
                  <router-link class="button ghost" :to="`/users/${user.id}/edit`">Edit</router-link>
                  <button class="button secondary" type="button" @click="handleDelete(user.id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="!users.length" class="empty-state">No users created yet.</div>
    </div>
  </section>
</template>
