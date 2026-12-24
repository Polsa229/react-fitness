import { render, screen } from '@testing-library/react';
import App from './App';

test('renders without crashing', () => {
  render(<App />);
  const submitButton = screen.getByText(/Envoyer/i);
  expect(submitButton).toBeInTheDocument();
});
