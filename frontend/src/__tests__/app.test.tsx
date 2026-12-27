import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

const hrefs = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('a'), (a) => a.getAttribute('href'))

describe('routes', () => {
  it.each([
    ['/', 'The MadisonLegal Advantage'],
    ['/how-automation-works', 'A Day in the Life'],
    ['/security', 'Your Data, Assured.'],
    ['/meet-the-founders', 'Meet the Founder'],
    ['/privacy-policy', 'Privacy Policy'],
    ['/terms-and-conditions', 'Terms & Conditions'],
  ])('renders %s', (path, heading) => {
    renderAt(path)
    expect(screen.getByRole('heading', { name: heading })).toBeTruthy()
  })

  it('sends the retired contact page to the home page', () => {
    renderAt('/book-a-demo')
    expect(screen.getByRole('heading', { name: 'The MadisonLegal Advantage' })).toBeTruthy()
    expect(document.querySelector('form')).toBeNull()
  })

  it.each(['/', '/how-automation-works', '/security', '/meet-the-founders'])(
    'has no link to the retired contact page on %s',
    (path) => {
      const { container } = renderAt(path)
      expect(hrefs(container)).not.toContain('/book-a-demo')
      expect(hrefs(container)).toContain('/demo')
    },
  )
})
