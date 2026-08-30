import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmployeeForm from './EmployeeForm';

const countries = [
  { id: '1', name: 'India' },
  { id: '2', name: 'USA' },
];

describe('EmployeeForm', () => {
  it('shows validation errors and blocks submission when required fields are empty', async () => {
    const onSubmit = vi.fn();
    render(<EmployeeForm countries={countries} onSubmit={onSubmit} onCancel={vi.fn()} />);

    fireEvent.click(screen.getByTestId('form-submit'));

    await waitFor(() => {
      expect(screen.getByText('Name is required.')).toBeInTheDocument();
    });
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
    expect(screen.getByText('Mobile number is required.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows an error for an invalid email format', async () => {
    render(<EmployeeForm countries={countries} onSubmit={vi.fn()} onCancel={vi.fn()} />);

    const emailInput = screen.getByTestId('input-email');
    await userEvent.type(emailInput, 'not-an-email');
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    });
  });

  it('submits valid values', async () => {
    const onSubmit = vi.fn();
    render(<EmployeeForm countries={countries} onSubmit={onSubmit} onCancel={vi.fn()} />);

    await userEvent.type(screen.getByTestId('input-name'), 'Jane Doe');
    await userEvent.type(screen.getByTestId('input-email'), 'jane@example.com');
    await userEvent.type(screen.getByTestId('input-mobile'), '9876543210');
    await userEvent.click(screen.getByTestId('input-country'));
    await userEvent.click(await screen.findByText('India'));
    await userEvent.type(screen.getByTestId('input-state'), 'Karnataka');
    await userEvent.type(screen.getByTestId('input-district'), 'Bengaluru Urban');

    fireEvent.click(screen.getByTestId('form-submit'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Jane Doe',
          email: 'jane@example.com',
          mobile: '9876543210',
          country: 'India',
          state: 'Karnataka',
          district: 'Bengaluru Urban',
        })
      );
    });
  });

  it('pre-populates fields from initialValues when editing', () => {
    render(
      <EmployeeForm
        countries={countries}
        initialValues={{
          name: 'Existing Employee',
          email: 'existing@example.com',
          mobile: '9000000000',
          country: 'USA',
          state: 'CA',
          district: 'LA',
        }}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        submitLabel="Update"
      />
    );

    expect(screen.getByTestId('input-name')).toHaveValue('Existing Employee');
    expect(screen.getByTestId('input-email')).toHaveValue('existing@example.com');
    expect(screen.getByText('Update')).toBeInTheDocument();
  });

  it('calls onCancel when the cancel button is clicked', () => {
    const onCancel = vi.fn();
    render(<EmployeeForm countries={countries} onSubmit={vi.fn()} onCancel={onCancel} />);

    fireEvent.click(screen.getByTestId('form-cancel'));

    expect(onCancel).toHaveBeenCalled();
  });
});
