import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
} from '@mui/material';
import { validateEmployee, isValid } from '../../utils/validation';

const EMPTY_FORM = {
  name: '',
  email: '',
  mobile: '',
  country: '',
  state: '',
  district: '',
};

// Presentational form component. Receives initial values, the country
// options list, and a submit callback via props - it owns only local UI
// state (field values + validation errors), no business/API logic.
export default function EmployeeForm({
  initialValues,
  countries = [],
  onSubmit,
  onCancel,
  submitting = false,
  submitLabel = 'Save',
}) {
  const [values, setValues] = useState({ ...EMPTY_FORM, ...initialValues });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setValues({ ...EMPTY_FORM, ...initialValues });
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const handleChange = (field) => (e) => {
    const newValues = { ...values, [field]: e.target.value };
    setValues(newValues);
    if (touched[field]) {
      setErrors(validateEmployee(newValues));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateEmployee(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateEmployee(values);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      mobile: true,
      country: true,
      state: true,
      district: true,
    });
    if (isValid(validationErrors)) {
      onSubmit(values);
    }
  };

  const errorFor = (field) => (touched[field] ? errors[field] : undefined);

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate data-testid="employee-form">
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Name"
            value={values.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            error={Boolean(errorFor('name'))}
            helperText={errorFor('name')}
            inputProps={{ 'data-testid': 'input-name', maxLength: 50 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Email"
            type="email"
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            error={Boolean(errorFor('email'))}
            helperText={errorFor('email')}
            inputProps={{ 'data-testid': 'input-email', maxLength: 100 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Mobile"
            value={values.mobile}
            onChange={handleChange('mobile')}
            onBlur={handleBlur('mobile')}
            error={Boolean(errorFor('mobile'))}
            helperText={errorFor('mobile')}
            inputProps={{ 'data-testid': 'input-mobile', maxLength: 15 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            select
            label="Country"
            value={values.country}
            onChange={handleChange('country')}
            onBlur={handleBlur('country')}
            error={Boolean(errorFor('country'))}
            helperText={errorFor('country')}
            inputProps={{ 'data-testid': 'input-country' }}
          >
            {countries.length === 0 && (
              <MenuItem value="" disabled>
                No countries available
              </MenuItem>
            )}
            {countries.map((c) => (
              <MenuItem key={c.id || c.name} value={c.name}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="State"
            value={values.state}
            onChange={handleChange('state')}
            onBlur={handleBlur('state')}
            error={Boolean(errorFor('state'))}
            helperText={errorFor('state')}
            inputProps={{ 'data-testid': 'input-state', maxLength: 50 }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="District"
            value={values.district}
            onChange={handleChange('district')}
            onBlur={handleBlur('district')}
            error={Boolean(errorFor('district'))}
            helperText={errorFor('district')}
            inputProps={{ 'data-testid': 'input-district', maxLength: 50 }}
          />
        </Grid>
      </Grid>

      <Box mt={3} display="flex" gap={2} justifyContent="flex-end">
        <Button onClick={onCancel} disabled={submitting} data-testid="form-cancel">
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          data-testid="form-submit"
        >
          {submitLabel}
        </Button>
      </Box>
    </Box>
  );
}
