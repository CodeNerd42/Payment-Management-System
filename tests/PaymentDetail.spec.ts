import { mount } from '@vue/test-utils'
import PaymentDetail from '../src/views/PaymentDetail.vue'
import { createTestRouter, createTestStore } from './test-utils'

describe('PaymentDetail', () => {
  it('renders payment detail for a valid id', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments/p1')
    await router.isReady()

    const wrapper = mount(PaymentDetail, {
      global: {
        plugins: [store, router]
      }
    })

    expect(wrapper.text()).toContain('INV-2026-0001')
    expect(wrapper.text()).toContain('Bhavin Turakhia')
    expect(wrapper.text()).toContain('Completed')
  })

  it('shows not found state when payment id is invalid', async () => {
    const store = createTestStore()
    const router = createTestRouter('/payments/unknown')
    await router.isReady()

    const wrapper = mount(PaymentDetail, {
      global: {
        plugins: [store, router]
      }
    })

    expect(wrapper.text()).toContain('Payment not found.')
  })
})
