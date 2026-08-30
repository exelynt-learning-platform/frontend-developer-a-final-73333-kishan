import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from '../features/employees/employeeSlice';
import countryReducer from '../features/countries/countrySlice';

export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    countries: countryReducer,
  },
});

// Factory used by tests to create isolated store instances with optional
// preloaded state, avoiding cross-test pollution.
export function setupStore(preloadedState) {
  return configureStore({
    reducer: {
      employees: employeeReducer,
      countries: countryReducer,
    },
    preloadedState,
  });
}
