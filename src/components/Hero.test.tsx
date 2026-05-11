import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the LottoPulse logo', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    expect(screen.getByText(/lotto/i)).toBeInTheDocument()
    expect(screen.getByText(/pulse/i)).toBeInTheDocument()
  })

  it('renders both game pills', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    expect(screen.getByRole('button', { name: /powerball/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /mega millions/i })).toBeInTheDocument()
  })

  it('marks the active game pill with is-active', () => {
    render(<Hero activeGame="megamillions" onGameChange={() => {}} />)
    expect(screen.getByRole('button', { name: /mega millions/i }).className).toContain('is-active')
    expect(screen.getByRole('button', { name: /powerball/i }).className).not.toContain('is-active')
  })

  it('calls onGameChange when a game pill is clicked', () => {
    const onChange = vi.fn()
    render(<Hero activeGame="powerball" onGameChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: /mega millions/i }))
    expect(onChange).toHaveBeenCalledWith('megamillions')
  })

  it('renders next-draw chips for both games', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    const draws = document.querySelectorAll('.next-draw-item')
    expect(draws.length).toBe(2)
  })
})
