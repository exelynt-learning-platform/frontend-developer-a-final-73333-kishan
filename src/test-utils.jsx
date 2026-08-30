import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { setupStore } from './app/store';

// Renders a component wrapped with a fresh Redux store + Router, so each
// test is isolated and can assert against real reducer behaviour instead
// of a fully mocked store.
export function renderWithProviders(
  ui,
  { preloadedState, store = setupStore(preloadedState), route = '/' } = {}
) {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    );
  }
  return { store, ...render(ui, { wrapper: Wrapper }) };
}

export const mockEmployee = (overrides = {}) => ({
  id: '1',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  mobile: '9876543210',
  country: 'India',
  state: 'Karnataka',
  district: 'Bengaluru Urban',
  ...overrides,
});
