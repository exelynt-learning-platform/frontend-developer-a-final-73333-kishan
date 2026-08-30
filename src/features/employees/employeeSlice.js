import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import employeeApi from '../../api/employeeApi';
import { toErrorMessage } from '../../api/apiClient';

// ---- Async thunks (side effects live here, the "Effects" equivalent) ----

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await employeeApi.getAll();
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

export const searchEmployeeById = createAsyncThunk(
  'employees/searchById',
  async (id, { rejectWithValue }) => {
    try {
      return await employeeApi.getById(id);
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

export const createEmployee = createAsyncThunk(
  'employees/create',
  async (employee, { rejectWithValue }) => {
    try {
      return await employeeApi.create(employee);
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, changes }, { rejectWithValue }) => {
    try {
      return await employeeApi.update(id, changes);
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id, { rejectWithValue }) => {
    try {
      await employeeApi.remove(id);
      return id;
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

const initialState = {
  items: [],
  listStatus: 'idle', // idle | loading | succeeded | failed
  listError: null,

  search: {
    status: 'idle', // idle | loading | succeeded | failed | not_found
    error: null,
    result: null,
    queryId: null,
  },

  mutation: {
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
};

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    clearSearch(state) {
      state.search = initialState.search;
    },
    clearMutationStatus(state) {
      state.mutation = initialState.mutation;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchEmployees
      .addCase(fetchEmployees.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.items = action.payload || [];
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.payload || 'Failed to load employees.';
      })

      // searchEmployeeById
      .addCase(searchEmployeeById.pending, (state, action) => {
        state.search.status = 'loading';
        state.search.error = null;
        state.search.result = null;
        state.search.queryId = action.meta.arg;
      })
      .addCase(searchEmployeeById.fulfilled, (state, action) => {
        state.search.status = 'succeeded';
        state.search.result = action.payload;
      })
      .addCase(searchEmployeeById.rejected, (state, action) => {
        state.search.status = 'not_found';
        state.search.error = action.payload || 'Employee not found.';
        state.search.result = null;
      })

      // createEmployee
      .addCase(createEmployee.pending, (state) => {
        state.mutation.status = 'loading';
        state.mutation.error = null;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.mutation.status = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.mutation.status = 'failed';
        state.mutation.error = action.payload || 'Failed to create employee.';
      })

      // updateEmployee
      .addCase(updateEmployee.pending, (state) => {
        state.mutation.status = 'loading';
        state.mutation.error = null;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.mutation.status = 'succeeded';
        const idx = state.items.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.mutation.status = 'failed';
        state.mutation.error = action.payload || 'Failed to update employee.';
      })

      // deleteEmployee
      .addCase(deleteEmployee.pending, (state) => {
        state.mutation.status = 'loading';
        state.mutation.error = null;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.mutation.status = 'succeeded';
        state.items = state.items.filter((e) => e.id !== action.payload);
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.mutation.status = 'failed';
        state.mutation.error = action.payload || 'Failed to delete employee.';
      });
  },
});

export const { clearSearch, clearMutationStatus } = employeeSlice.actions;

// ---- Selectors ----
export const selectEmployeeState = (state) => state.employees;
export const selectAllEmployees = (state) => state.employees.items;
export const selectListStatus = (state) => state.employees.listStatus;
export const selectListError = (state) => state.employees.listError;
export const selectSearch = (state) => state.employees.search;
export const selectMutation = (state) => state.employees.mutation;

export const selectEmployeeById = createSelector(
  [selectAllEmployees, (state, id) => id],
  (items, id) => items.find((e) => String(e.id) === String(id))
);

export default employeeSlice.reducer;
