import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import OccasionGreeting from '@/components/ui/OccasionGreeting.vue'

function mountOn(year, month, day) {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(year, month - 1, day, 12))
  return mount(OccasionGreeting)
}

afterEach(() => {
  vi.useRealTimers()
})

describe('OccasionGreeting', () => {
  it('renders nothing on an ordinary day', () => {
    const wrapper = mountOn(2026, 7, 15)
    expect(wrapper.find('[data-testid="occasion-greeting"]').exists()).toBe(false)
  })

  it('greets a holiday with its symbol', () => {
    const wrapper = mountOn(2026, 12, 25)
    const item = wrapper.find('[data-occasion="christmas"]')
    expect(item.text()).toBe('🎄 Frohe Weihnachten!')
    expect(item.find('[aria-hidden="true"]').text()).toBe('🎄')
  })

  it('congratulates on the birthday with the age', () => {
    expect(mountOn(2027, 3, 26).text()).toContain('Heute wird open bridge server 1 Jahr alt!')
    expect(mountOn(2028, 3, 26).text()).toContain('Heute wird open bridge server 2 Jahre alt!')
  })
})
