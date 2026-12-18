import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HomeView from '@/views/HomeView.vue'

describe('HomeView', () => {
  it('renders single H1, 3 game modes, 6 steps, and toggles FAQ items', async () => {
    const wrapper = mount(HomeView, {
      props: { locale: 'en' },
    })

    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.findAll('.mode-card')).toHaveLength(3)
    expect(wrapper.findAll('.step-card')).toHaveLength(6)
    expect(wrapper.findAll('.set-card')).toHaveLength(6)

    const secondFaqTrigger = wrapper.findAll('.faq-item__trigger')[1]!
    expect(secondFaqTrigger.attributes('aria-expanded')).toBe('false')
    await secondFaqTrigger.trigger('click')
    expect(secondFaqTrigger.attributes('aria-expanded')).toBe('true')
  })

  it('renders Spanish home page copy', () => {
    const wrapper = mount(HomeView, {
      props: { locale: 'es' },
    })

    expect(wrapper.find('h1').text()).toContain('Dibuja fatal')
    expect(wrapper.find('.screenshots').exists()).toBe(false)
    expect(wrapper.find('.hero__phone').exists()).toBe(false)
  })
})
