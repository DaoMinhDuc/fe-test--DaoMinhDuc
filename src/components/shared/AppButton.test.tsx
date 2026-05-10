import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { AppButton } from './AppButton'

describe('AppButton', () => {
  it('renders children correctly', () => {
    render(<AppButton>Click Me</AppButton>)
    expect(screen.getByText('Click Me')).toBeInTheDocument()
  })

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn()
    render(<AppButton onClick={handleClick}>Click Me</AppButton>)
    
    fireEvent.click(screen.getByText('Click Me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies danger styling when danger prop is true', () => {
    render(<AppButton danger>Delete</AppButton>)
    const button = screen.getByRole('button', { name: 'Delete' })
    expect(button).toHaveClass('ant-btn-dangerous')
  })
})
