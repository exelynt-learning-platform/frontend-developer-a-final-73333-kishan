import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import countryApi from '../../api/countryApi';
import { toErrorMessage } from '../../api/apiClient';

export const fetchCountries = createAsyncThunk(
  'countries/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await countryApi.getAll();
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  }
);

const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
};

const countrySlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload || [];
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load countries.';
      });
  },
});

export const selectAllCountries = (state) => state.countries.items;
export const selectCountriesStatus = (state) => state.countries.status;
export const selectCountriesError = (state) => state.countries.error;

export default countrySlice.reducer;
