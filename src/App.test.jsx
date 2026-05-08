import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders blog header, about text, and article content from props/data', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByAltText('blog logo')).toBeInTheDocument()
    expect(screen.getByText(/welcome to my personal blog/i)).toBeInTheDocument()
    expect(screen.getByText(/How I Plan A New React Project/i)).toBeInTheDocument()
  })
})
