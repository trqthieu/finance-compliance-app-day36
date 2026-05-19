import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders app header', () => {
    render(<App />);
    const headerElement = screen.getByText(/Finance Compliance App/i);
    expect(headerElement).toBeInTheDocument();
  });

  test('renders login form when not authenticated', () => {
    render(<App />);
    const loginButton = screen.getByRole('button', { name: /login/i });
    expect(loginButton).toBeInTheDocument();
  });
});
