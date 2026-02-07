import { createStore } from 'vuex'
import users from './users'
import payments from './payments'

export default createStore({
  modules: {
    users,
    payments
  }
})
