import { validateEmployee, isValid } from './validation';

const validEmployee = {
  name: 'John Smith',
  email: 'john.smith@example.com',
  mobile: '9876543210',
  country: 'India',
  state: 'Karnataka',
  district: 'Bengaluru Urban',
};

describe('validateEmployee', () => {
  it('returns no errors for a fully valid employee', () => {
    const errors = validateEmployee(validEmployee);
    expect(isValid(errors)).toBe(true);
  });

  it('requires name', () => {
    const errors = validateEmployee({ ...validEmployee, name: '' });
    expect(errors.name).toMatch(/required/i);
  });

  it('rejects a name shorter than the minimum length', () => {
    const errors = validateEmployee({ ...validEmployee, name: 'A' });
    expect(errors.name).toMatch(/at least/i);
  });

  it('rejects a name longer than the maximum length', () => {
    const errors = validateEmployee({ ...validEmployee, name: 'A'.repeat(51) });
    expect(errors.name).toMatch(/at most/i);
  });

  it('requires email', () => {
    const errors = validateEmployee({ ...validEmployee, email: '' });
    expect(errors.email).toMatch(/required/i);
  });

  it.each(['not-an-email', 'missing@domain', '@no-local.com', 'spaces in@email.com'])(
    'rejects invalid email format: %s',
    (badEmail) => {
      const errors = validateEmployee({ ...validEmployee, email: badEmail });
      expect(errors.email).toMatch(/valid email/i);
    }
  );

  it('accepts a valid email', () => {
    const errors = validateEmployee({ ...validEmployee, email: 'valid.user@example.co.in' });
    expect(errors.email).toBeUndefined();
  });

  it('requires mobile number', () => {
    const errors = validateEmployee({ ...validEmployee, mobile: '' });
    expect(errors.mobile).toMatch(/required/i);
  });

  it('rejects mobile numbers with too few digits', () => {
    const errors = validateEmployee({ ...validEmployee, mobile: '12345' });
    expect(errors.mobile).toMatch(/at least/i);
  });

  it('rejects mobile numbers with too many digits', () => {
    const errors = validateEmployee({ ...validEmployee, mobile: '1'.repeat(16) });
    expect(errors.mobile).toMatch(/at most/i);
  });

  it('rejects mobile numbers containing letters', () => {
    const errors = validateEmployee({ ...validEmployee, mobile: '98765abcde' });
    expect(errors.mobile).toMatch(/digits/i);
  });

  it('requires country', () => {
    const errors = validateEmployee({ ...validEmployee, country: '' });
    expect(errors.country).toMatch(/required/i);
  });

  it('requires state', () => {
    const errors = validateEmployee({ ...validEmployee, state: '' });
    expect(errors.state).toMatch(/required/i);
  });

  it('requires district', () => {
    const errors = validateEmployee({ ...validEmployee, district: '' });
    expect(errors.district).toMatch(/required/i);
  });
});
