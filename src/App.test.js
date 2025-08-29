import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Plantsy Admin heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/🌱 Plantsy Admin/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders search input', () => {
  render(<App />);
  const searchInput = screen.getByPlaceholderText(/Search plants/i);
  expect(searchInput).toBeInTheDocument();
});

test('renders new plant form', () => {
  render(<App />);
  const nameInput = screen.getByPlaceholderText(/Plant Name/i);
  const imageInput = screen.getByPlaceholderText(/Image URL/i);
  const priceInput = screen.getByPlaceholderText(/Price/i);
  const submitButton = screen.getByText(/Add Plant/i);
  
  expect(nameInput).toBeInTheDocument();
  expect(imageInput).toBeInTheDocument();
  expect(priceInput).toBeInTheDocument();
  expect(submitButton).toBeInTheDocument();
});
