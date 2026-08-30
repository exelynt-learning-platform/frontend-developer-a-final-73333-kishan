import { configureStore } from '@reduxjs/toolkit';
import employeeReducer, {
  fetchEmployees,
  searchEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  clearSearch,
} from './employeeSlice';
import employeeApi from '../../api/employeeApi';

vi.mock('../../api/employeeApi');

function buildStore() {
  return configureStore({ reducer: { employees: employeeReducer } });
}

const sampleEmployee = {
  id: '1',
  name: 'Jane Doe',
  email: 'jane@example.com',
  mobile: '9876543210',
  country: 'India',
  state: 'Karnataka',
  district: 'Bengaluru',
};

describe('employeeSlice reducers', () => {
  it('returns the initial state', () => {
    const state = employeeReducer(undefined, { type: '@@INIT' });
    expect(state.items).toEqual([]);
    expect(state.listStatus).toBe('idle');
    expect(state.search.status).toBe('idle');
  });

  it('clearSearch resets the search slice', () => {
    const withResult = employeeReducer(undefined, {
      type: searchEmployeeById.fulfilled.type,
      payload: sampleEmployee,
    });
    expect(withResult.search.result).toEqual(sampleEmployee);

    const cleared = employeeReducer(withResult, clearSearch());
    expect(cleared.search.result).toBeNull();
    expect(cleared.search.status).toBe('idle');
  });
});

describe('employeeSlice async thunks', () => {
  afterEach(() => vi.clearAllMocks());

  it('fetchEmployees populates items on success', async () => {
    employeeApi.getAll.mockResolvedValueOnce([sampleEmployee]);
    const store = buildStore();

    await store.dispatch(fetchEmployees());

    const state = store.getState().employees;
    expect(state.listStatus).toBe('succeeded');
    expect(state.items).toEqual([sampleEmployee]);
  });

  it('fetchEmployees sets an error on failure', async () => {
    employeeApi.getAll.mockRejectedValueOnce({ message: 'boom' });
    const store = buildStore();

    await store.dispatch(fetchEmployees());

    const state = store.getState().employees;
    expect(state.listStatus).toBe('failed');
    expect(state.listError).toBeTruthy();
  });

  it('searchEmployeeById marks status as not_found on 404-style rejection', async () => {
    employeeApi.getById.mockRejectedValueOnce({
      response: { status: 404 },
    });
    const store = buildStore();

    await store.dispatch(searchEmployeeById('999'));

    const state = store.getState().employees;
    expect(state.search.status).toBe('not_found');
    expect(state.search.result).toBeNull();
  });

  it('createEmployee prepends the new employee to items', async () => {
    employeeApi.create.mockResolvedValueOnce(sampleEmployee);
    const store = buildStore();

    await store.dispatch(createEmployee(sampleEmployee));

    const state = store.getState().employees;
    expect(state.items[0]).toEqual(sampleEmployee);
    expect(state.mutation.status).toBe('succeeded');
  });

  it('updateEmployee replaces the matching item', async () => {
    employeeApi.getAll.mockResolvedValueOnce([sampleEmployee]);
    const updated = { ...sampleEmployee, name: 'Jane Updated' };
    employeeApi.update.mockResolvedValueOnce(updated);

    const store = buildStore();
    await store.dispatch(fetchEmployees());
    await store.dispatch(updateEmployee({ id: '1', changes: updated }));

    const state = store.getState().employees;
    expect(state.items[0].name).toBe('Jane Updated');
  });

  it('deleteEmployee removes the item from state', async () => {
    employeeApi.getAll.mockResolvedValueOnce([sampleEmployee]);
    employeeApi.remove.mockResolvedValueOnce({});

    const store = buildStore();
    await store.dispatch(fetchEmployees());
    await store.dispatch(deleteEmployee('1'));

    const state = store.getState().employees;
    expect(state.items).toHaveLength(0);
  });

  it('sets mutation error state when delete fails', async () => {
    employeeApi.remove.mockRejectedValueOnce({ message: 'cannot delete' });
    const store = buildStore();

    await store.dispatch(deleteEmployee('1'));

    const state = store.getState().employees;
    expect(state.mutation.status).toBe('failed');
    expect(state.mutation.error).toBeTruthy();
  });
});
