import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PageShell from '@/components/layout/PageShell.vue'

describe('PageShell layout', () => {
  it('renders skip link, header, footer, and store badges in English', () => {
    const wrapper = mount(PageShell, {
      props: { locale: 'en', currentPage: 'home' },
      slots: { default: '<main id="main-content"><h1>Hello</h1></main>' },
    })

    expect(wrapper.find('.skip-link').attributes('href')).toBe('#main-content')
    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
    expect(wrapper.findAll('.store-badges__link')).toHaveLength(2)
    expect(wrapper.text()).toContain('drodriguez.apps@gmail.com')
  })

  it('renders Spanish navigation and labels when locale is es', () => {
    const wrapper = mount(PageShell, {
      props: { locale: 'es', currentPage: 'home' },
      slots: { default: '<main id="main-content"><h1>Hola</h1></main>' },
    })

    expect(wrapper.text()).toContain('Inicio')
    expect(wrapper.find('a[aria-label="Disponible en Google Play"]').exists()).toBe(true)
  })
})
