import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, Paper } from '@mui/material';

import {
  createEmployee,
  updateEmployee,
  fetchEmployees,
  selectEmployeeById,
  selectListStatus,
  selectMutation,
  clearMutationStatus,
} from '../features/employees/employeeSlice';
import { fetchCountries, selectAllCountries, selectCountriesStatus } from '../features/countries/countrySlice';

import EmployeeForm from '../components/employees/EmployeeForm';
import LoadingState from '../components/common/LoadingState';

// Smart component: resolves whether we're adding or editing based on the
// route, loads reference data (countries) and, for edit mode, ensures the
// employee list is loaded so the record can be pre-populated.
export default function EmployeeFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const countries = useSelector(selectAllCountries);
  const countriesStatus = useSelector(selectCountriesStatus);
  const listStatus = useSelector(selectListStatus);
  const mutation = useSelector(selectMutation);
  const employee = useSelector((state) => selectEmployeeById(state, id));

  useEffect(() => {
    if (countriesStatus === 'idle') dispatch(fetchCountries());
  }, [countriesStatus, dispatch]);

  useEffect(() => {
    if (isEditMode && listStatus === 'idle') {
      dispatch(fetchEmployees());
    }
  }, [isEditMode, listStatus, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearMutationStatus());
    };
  }, [dispatch]);

  const handleSubmit = async (values) => {
    const action = isEditMode
      ? updateEmployee({ id, changes: values })
      : createEmployee(values);

    const result = await dispatch(action);
    if (!result.error) {
      navigate('/employees');
    }
  };

  const handleCancel = () => navigate('/employees');

  const isLoadingEditData = isEditMode && listStatus === 'loading' && !employee;

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} mb={3}>
        {isEditMode ? 'Edit Employee' : 'Add Employee'}
      </Typography>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
        {isLoadingEditData ? (
          <LoadingState label="Loading employee..." />
        ) : (
          <EmployeeForm
            initialValues={isEditMode ? employee : undefined}
            countries={countries}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            submitting={mutation.status === 'loading'}
            submitLabel={isEditMode ? 'Update' : 'Create'}
          />
        )}
        {mutation.status === 'failed' && (
          <Typography color="error" variant="body2" mt={2} data-testid="form-error">
            {mutation.error}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}
