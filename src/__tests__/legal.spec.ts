import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LegalPageView from '@/views/LegalPageView.vue'

describe('LegalPageView', () => {
  it('renders Privacy Policy with tabs and contact email in English', () => {
    const wrapper = mount(LegalPageView, {
      props: { locale: 'en', pageKey: 'privacy' },
    })

    expect(wrapper.find('h1').text()).toBe('Privacy Policy')
    expect(wrapper.findAll('.legal-page__tab')).toHaveLength(4)
    expect(wrapper.text()).toContain('drodriguez.apps@gmail.com')
  })

  it('renders Spanish Data Deletion instructions', () => {
    const wrapper = mount(LegalPageView, {
      props: { locale: 'es', pageKey: 'dataDeletion' },
    })

    expect(wrapper.find('h1').text()).toBe('Instrucciones de Eliminación de Datos')
    expect(wrapper.text()).toContain('Firebase')
  })
})
