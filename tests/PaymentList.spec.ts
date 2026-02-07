import { mount } from '@vue/test-utils'
import PaymentList from '../src/views/PaymentList.vue'
import { createTestRouter, createTestStore } from './test-utils'

describe('PaymentList', () => {
  it('filters payments by status', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments')
    await router.isReady()

    const wrapper = mount(PaymentList, {
      global: {
        plugins: [store, router]
      }
    })

    const allRows = wrapper.findAll('tbody tr')
    expect(allRows.length).toBe(store.getters['payments/allPayments'].length)

    await wrapper.find('#status').setValue('Pending')

    const filteredRows = wrapper.findAll('tbody tr')
    expect(filteredRows.length).toBe(1)
    expect(wrapper.text()).toContain('Pending')
  })

  it('filters payments by search text', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments')
    await router.isReady()

    const wrapper = mount(PaymentList, {
      global: {
        plugins: [store, router]
      }
    })

    await wrapper.find('#search').setValue('INV-2026-0003')

    const filteredRows = wrapper.findAll('tbody tr')
    expect(filteredRows.length).toBe(1)
    expect(wrapper.text()).toContain('INV-2026-0003')
  })
})
