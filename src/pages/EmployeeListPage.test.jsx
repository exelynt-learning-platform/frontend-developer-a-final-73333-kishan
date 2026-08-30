import React from 'react';
import { screen, waitFor, fireEvent } from '@testing-library/react';
import { renderWithProviders, mockEmployee } from '../test-utils';
import EmployeeListPage from './EmployeeListPage';
import employeeApi from '../api/employeeApi';

vi.mock('../api/employeeApi');

describe('EmployeeListPage', () => {
  afterEach(() => vi.clearAllMocks());

  it('shows a loading state while fetching, then renders the employee list', async () => {
    employeeApi.getAll.mockResolvedValueOnce([mockEmployee()]);

    renderWithProviders(<EmployeeListPage />);

    expect(screen.getByTestId('loading-state')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    });
  });

  it('shows an empty state when there are no employees', async () => {
    employeeApi.getAll.mockResolvedValueOnce([]);

    renderWithProviders(<EmployeeListPage />);

    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    });
  });

  it('shows an error state with a retry option when the fetch fails', async () => {
    employeeApi.getAll.mockRejectedValueOnce({ message: 'Network Error' });

    renderWithProviders(<EmployeeListPage />);

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toBeInTheDocument();
    });
    expect(screen.getByTestId('retry-button')).toBeInTheDocument();
  });

  it('shows a not-found message when searching for a nonexistent employee id', async () => {
    employeeApi.getAll.mockResolvedValueOnce([mockEmployee()]);
    employeeApi.getById.mockRejectedValueOnce({ response: { status: 404 } });

    renderWithProviders(<EmployeeListPage />);
    await waitFor(() => screen.getByText('Jane Doe'));

    await fireEvent.change(screen.getByTestId('search-input'), { target: { value: '999' } });
    fireEvent.click(screen.getByTestId('search-submit'));

    await waitFor(() => {
      expect(screen.getByTestId('search-not-found')).toBeInTheDocument();
    });
  });

  it('opens a confirmation dialog before deleting and removes the row on confirm', async () => {
    employeeApi.getAll.mockResolvedValueOnce([mockEmployee()]);
    employeeApi.remove.mockResolvedValueOnce({});

    renderWithProviders(<EmployeeListPage />);
    await waitFor(() => screen.getByText('Jane Doe'));

    fireEvent.click(screen.getByLabelText('delete-1'));

    expect(screen.getByTestId('confirm-dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('confirm-ok'));

    await waitFor(() => {
      expect(employeeApi.remove).toHaveBeenCalledWith('1');
    });
    await waitFor(() => {
      expect(screen.queryByText('Jane Doe')).not.toBeInTheDocument();
    });
  });

  it('does not delete when the confirmation dialog is cancelled', async () => {
    employeeApi.getAll.mockResolvedValueOnce([mockEmployee()]);

    renderWithProviders(<EmployeeListPage />);
    await waitFor(() => screen.getByText('Jane Doe'));

    fireEvent.click(screen.getByLabelText('delete-1'));
    fireEvent.click(screen.getByTestId('confirm-cancel'));

    expect(employeeApi.remove).not.toHaveBeenCalled();
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
  });
});
