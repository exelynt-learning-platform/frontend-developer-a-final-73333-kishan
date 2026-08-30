import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Stack, Alert, Snackbar } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import {
  fetchEmployees,
  searchEmployeeById,
  deleteEmployee,
  clearSearch,
  clearMutationStatus,
  selectAllEmployees,
  selectListStatus,
  selectListError,
  selectSearch,
  selectMutation,
} from '../features/employees/employeeSlice';

import EmployeeTable from '../components/employees/EmployeeTable';
import EmployeeSearchBar from '../components/employees/EmployeeSearchBar';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';

// Smart component: owns data-fetching, Redux dispatch, navigation, and
// local UI state (dialog open/closed, snackbar). Delegates all rendering
// of the actual rows/search box to dumb, reusable components.
export default function EmployeeListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const employees = useSelector(selectAllEmployees);
  const listStatus = useSelector(selectListStatus);
  const listError = useSelector(selectListError);
  const search = useSelector(selectSearch);
  const mutation = useSelector(selectMutation);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState(null);

  const loadEmployees = useCallback(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    if (mutation.status === 'succeeded') {
      setSnackbar({ severity: 'success', message: 'Operation completed successfully.' });
      dispatch(clearMutationStatus());
    } else if (mutation.status === 'failed') {
      setSnackbar({ severity: 'error', message: mutation.error });
      dispatch(clearMutationStatus());
    }
  }, [mutation.status, mutation.error, dispatch]);

  const handleSearch = (id) => {
    dispatch(searchEmployeeById(id));
  };

  const handleClearSearch = () => {
    dispatch(clearSearch());
  };

  const handleEdit = (employee) => {
    navigate(`/employees/${employee.id}/edit`);
  };

  const handleDeleteRequest = (employee) => {
    setDeleteTarget(employee);
  };

  const handleDeleteCancel = () => setDeleteTarget(null);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    await dispatch(deleteEmployee(deleteTarget.id));
    setDeleteTarget(null);
  };

  const isSearching = search.status === 'loading';
  const hasSearchResult = search.status === 'succeeded' && search.result;
  const searchNotFound = search.status === 'not_found';

  const displayedEmployees = hasSearchResult ? [search.result] : employees;

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        mb={3}
      >
        <Typography variant="h5" fontWeight={600}>
          Employees
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/employees/new')}
          data-testid="add-employee-button"
        >
          Add Employee
        </Button>
      </Stack>

      <Box mb={2}>
        <EmployeeSearchBar
          onSearch={handleSearch}
          onClear={handleClearSearch}
          loading={isSearching}
        />
      </Box>

      {searchNotFound && (
        <Box mb={2} data-testid="search-not-found">
          <Alert severity="warning">{search.error || 'No employee found with that ID.'}</Alert>
        </Box>
      )}

      {isSearching && <LoadingState label="Searching employee..." />}

      {!isSearching && listStatus === 'loading' && !hasSearchResult && (
        <LoadingState label="Loading employees..." />
      )}

      {!isSearching && listStatus === 'failed' && (
        <ErrorState message={listError} onRetry={loadEmployees} />
      )}

      {!isSearching &&
        listStatus === 'succeeded' &&
        displayedEmployees.length === 0 &&
        !searchNotFound && (
          <EmptyState
            title="No employees found"
            subtitle="Add your first employee to get started."
          />
        )}

      {!isSearching && displayedEmployees.length > 0 && (
        <EmployeeTable
          employees={displayedEmployees}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete employee"
        content={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={mutation.status === 'loading'}
      />

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={4000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {snackbar ? (
          <Alert severity={snackbar.severity} onClose={() => setSnackbar(null)}>
            {snackbar.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
}
