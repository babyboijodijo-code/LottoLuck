import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ScoringKey from './ScoringKey'

describe('ScoringKey', () => {
  it('renders the three signal labels', () => {
    render(<ScoringKey />)
    expect(screen.getByText(/frequency/i)).toBeInTheDocument()
    expect(screen.getByText(/recency/i)).toBeInTheDocument()
    expect(screen.getByText(/^gap$/i)).toBeInTheDocument()
  })

  it('renders the three weights', () => {
    render(<ScoringKey />)
    const weights = screen.getAllByText(/35%|30%/)
    expect(weights.length).toBe(3)
  })
})
