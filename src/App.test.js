import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

test('navigates between Home and Profile and displays the current URL', () => {
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: 'Go to Profile' }))
  expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument()
  expect(screen.getByText('Current URL: /profile')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Go to Home' }))
  expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument()
})
