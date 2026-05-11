import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DeckTabs from './DeckTabs'

describe('DeckTabs', () => {
  it('renders all three deck tabs', () => {
    render(<DeckTabs activeDeck="numbers" onChange={() => {}} />)
    expect(screen.getByRole('button', { name: /numbers/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /stars/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /lookup/i })).toBeInTheDocument()
  })

  it('marks the active deck button with is-active class', () => {
    render(<DeckTabs activeDeck="stars" onChange={() => {}} />)
    expect(screen.getByRole('button', { name: /stars/i }).className).toContain('is-active')
    expect(screen.getByRole('button', { name: /numbers/i }).className).not.toContain('is-active')
  })

  it('calls onChange with the clicked deck id', () => {
    const onChange = vi.fn()
    render(<DeckTabs activeDeck="numbers" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: /lookup/i }))
    expect(onChange).toHaveBeenCalledWith('lookup')
  })
})
