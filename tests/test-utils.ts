import { createStore, Store } from 'vuex'
import { createMemoryHistory, createRouter, Router } from 'vue-router'
import users from '../src/store/users'
import payments from '../src/store/payments'

export const createTestStore = (): Store<any> =>
  createStore({
    modules: {
      users: { ...users },
      payments: { ...payments }
    }
  })

export const createTestRouter = (initialRoute: string = '/'): Router => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/payments', component: { template: '<div />' } },
      { path: '/payments/new', component: { template: '<div />' } },
      { path: '/payments/:id', component: { template: '<div />' } },
      { path: '/payments/:id/edit', component: { template: '<div />' } },
      { path: '/users', component: { template: '<div />' } },
      { path: '/users/new', component: { template: '<div />' } },
      { path: '/users/:id/edit', component: { template: '<div />' } }
    ]
  })

  router.push(initialRoute)
  return router
}
