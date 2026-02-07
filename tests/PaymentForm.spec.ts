import { flushPromises, mount } from '@vue/test-utils'
import PaymentForm from '../src/views/PaymentForm.vue'
import { createTestRouter, createTestStore } from './test-utils'

describe('PaymentForm', () => {
  it('shows validation errors when required fields are missing', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments/new')
    await router.isReady()

    const wrapper = mount(PaymentForm, {
      global: {
        plugins: [store, router]
      }
    })

    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.text()).toContain('Assign a user.')
    expect(wrapper.text()).toContain('Amount must be greater than 0.')
  })

  it('creates a new payment and navigates back to list', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments/new')
    await router.isReady()

    const wrapper = mount(PaymentForm, {
      global: {
        plugins: [store, router]
      }
    })

    const initialCount = store.getters['payments/allPayments'].length

    await wrapper.find('#user').setValue(store.getters['users/allUsers'][0].id)
    await wrapper.find('#amount').setValue('250')
    await wrapper.find('#reference').setValue('INV-2026-0101')
    await wrapper.find('#description').setValue('Quarterly services')

    await wrapper.find('form').trigger('submit.prevent')
    await flushPromises()

    expect(store.getters['payments/allPayments'].length).toBe(initialCount + 1)
    expect(router.currentRoute.value.path).toBe('/payments')
  })
})
