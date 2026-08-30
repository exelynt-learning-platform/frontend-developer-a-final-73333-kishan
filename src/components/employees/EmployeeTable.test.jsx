import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EmployeeTable from './EmployeeTable';

const employees = [
  { id: '1', name: 'Jane Doe', email: 'jane@example.com', mobile: '9876543210', country: 'India' },
  { id: '2', name: 'John Roe', email: 'john@example.com', mobile: '9123456780', country: 'USA' },
];

describe('EmployeeTable', () => {
  it('renders a row for each employee with the required columns', () => {
    render(<EmployeeTable employees={employees} onEdit={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    expect(screen.getByText('9876543210')).toBeInTheDocument();
    expect(screen.getByText('India')).toBeInTheDocument();
    expect(screen.getByText('John Roe')).toBeInTheDocument();
  });

  it('calls onEdit with the employee when the edit icon is clicked', () => {
    const onEdit = vi.fn();
    render(<EmployeeTable employees={employees} onEdit={onEdit} onDelete={vi.fn()} />);

    fireEvent.click(screen.getByLabelText('edit-1'));

    expect(onEdit).toHaveBeenCalledWith(employees[0]);
  });

  it('calls onDelete with the employee when the delete icon is clicked', () => {
    const onDelete = vi.fn();
    render(<EmployeeTable employees={employees} onEdit={vi.fn()} onDelete={onDelete} />);

    fireEvent.click(screen.getByLabelText('delete-2'));

    expect(onDelete).toHaveBeenCalledWith(employees[1]);
  });

  it('renders no rows when the employee list is empty', () => {
    render(<EmployeeTable employees={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.queryByText('Jane Doe')).not.toBeInTheDocument();
  });
});
