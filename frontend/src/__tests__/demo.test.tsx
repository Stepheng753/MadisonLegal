import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Demo from '../pages/Demo'

const fetchMock = vi.fn(async (url: string) => {
  const body = url.endsWith('.csv') ? 'Provider,Amount\nAcme Clinic,100\n' : '<p>Report</p>'
  return new Response(body)
})

const open = () =>
  render(
    <MemoryRouter>
      <Demo />
    </MemoryRouter>,
  )

const click = (text: string | RegExp) => fireEvent.click(screen.getByText(text))
const finishProcessing = () => act(() => vi.advanceTimersByTimeAsync(3000))

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('fetch', fetchMock)
  fetchMock.mockClear()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('demo', () => {
  it('opens without a sign-in and without any request', () => {
    open()
    expect(screen.getByRole('heading', { name: 'Automated Legal Workflows' })).toBeTruthy()
    expect(document.querySelector('input')).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reconciles bills using only the bundled sample file', async () => {
    open()
    click('PI Law')
    click('Reconciliate Bills')
    click('Upload')
    await finishProcessing()
    expect(screen.getByText('Acme Clinic')).toBeTruthy()
    expect(fetchMock.mock.calls).toEqual([['/demo-assets/reconciliate-output.csv']])
  })

  it('walks Meeting to Clio from transcript to synced matter', async () => {
    open()
    click('Administrative')
    click('Meeting to Clio')
    click('Upload Transcript')
    await finishProcessing()
    click('Continue to Form')
    await finishProcessing()
    click('Continue to Clio')
    await finishProcessing()
    expect(screen.getByText('Clio Sync Complete')).toBeTruthy()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('alternates the figure output after a disapproval', async () => {
    open()
    click('IP Law')
    click('Figure Conversion')
    click('Upload')
    await finishProcessing()
    const output = () => screen.getByAltText('Generated').getAttribute('src')
    expect(output()).toBe('/demo-assets/figure-output.png')
    click('Disapprove')
    click('Submit Feedback')
    await finishProcessing()
    expect(output()).toBe('/demo-assets/figure-output2.png')
  })
})
