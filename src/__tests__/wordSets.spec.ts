import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import WordSetsView from '@/views/WordSetsView.vue'

describe('WordSetsView', () => {
  it('renders all 11 sets and highlights free custom sets across devices in EN', () => {
    const wrapper = mount(WordSetsView, {
      props: { locale: 'en' },
    })

    expect(wrapper.findAll('.set-card')).toHaveLength(11)
    const customSection = wrapper.find('.custom-sets')
    expect(customSection.exists()).toBe(true)
    expect(customSection.text().toLowerCase()).toContain('free')
    expect(customSection.text().toLowerCase()).toContain('different devices')
  })

  it('renders custom sets section in Spanish', () => {
    const wrapper = mount(WordSetsView, {
      props: { locale: 'es' },
    })

    expect(wrapper.findAll('.set-card')).toHaveLength(11)
    const customSection = wrapper.find('.custom-sets')
    expect(customSection.exists()).toBe(true)
    expect(customSection.text().toLowerCase()).toContain('gratis')
    expect(customSection.text().toLowerCase()).toContain('distintos dispositivos')
  })
})
