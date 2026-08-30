import apiClient from './apiClient';
import employeeApi from './employeeApi';

// Mock the underlying axios client so no real network calls happen.
vi.mock('./apiClient', () => ({
  __esModule: true,
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
  toErrorMessage: vi.fn(),
}));

describe('employeeApi', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('getAll fetches the employee list', async () => {
    const mockData = [{ id: '1', name: 'Jane' }];
    apiClient.get.mockResolvedValueOnce({ data: mockData });

    const result = await employeeApi.getAll();

    expect(apiClient.get).toHaveBeenCalledWith('/employee');
    expect(result).toEqual(mockData);
  });

  it('getById fetches a single employee by id', async () => {
    const mockData = { id: '5', name: 'John' };
    apiClient.get.mockResolvedValueOnce({ data: mockData });

    const result = await employeeApi.getById('5');

    expect(apiClient.get).toHaveBeenCalledWith('/employee/5');
    expect(result).toEqual(mockData);
  });

  it('create posts a new employee', async () => {
    const payload = { name: 'New Employee' };
    const mockData = { id: '10', ...payload };
    apiClient.post.mockResolvedValueOnce({ data: mockData });

    const result = await employeeApi.create(payload);

    expect(apiClient.post).toHaveBeenCalledWith('/employee', payload);
    expect(result).toEqual(mockData);
  });

  it('update puts changes to an existing employee', async () => {
    const changes = { name: 'Updated Name' };
    const mockData = { id: '3', ...changes };
    apiClient.put.mockResolvedValueOnce({ data: mockData });

    const result = await employeeApi.update('3', changes);

    expect(apiClient.put).toHaveBeenCalledWith('/employee/3', changes);
    expect(result).toEqual(mockData);
  });

  it('remove deletes an employee by id', async () => {
    apiClient.delete.mockResolvedValueOnce({ data: {} });

    await employeeApi.remove('7');

    expect(apiClient.delete).toHaveBeenCalledWith('/employee/7');
  });

  it('propagates rejected promises on failure', async () => {
    apiClient.get.mockRejectedValueOnce(new Error('Network Error'));
    await expect(employeeApi.getAll()).rejects.toThrow('Network Error');
  });
});
