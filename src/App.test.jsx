import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

it('renders without crashing', () => {
  render(<App />);
  expect(screen.getByText('All systems go. Click for credits!')).toBeDefined();
});
