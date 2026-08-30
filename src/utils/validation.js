// Centralized, framework-agnostic validation rules for the employee form.
// Kept separate from components so validation logic can be unit tested on
// its own and reused anywhere (e.g. server-side, if this were extended).

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9+\-\s]+$/;

export const FIELD_LIMITS = {
  name: { min: 2, max: 50 },
  email: { max: 100 },
  mobile: { min: 7, max: 15 },
  country: {},
  state: { min: 2, max: 50 },
  district: { min: 2, max: 50 },
};

export function validateEmployee(values) {
  const errors = {};

  // Name
  if (!values.name || !values.name.trim()) {
    errors.name = 'Name is required.';
  } else if (values.name.trim().length < FIELD_LIMITS.name.min) {
    errors.name = `Name must be at least ${FIELD_LIMITS.name.min} characters.`;
  } else if (values.name.trim().length > FIELD_LIMITS.name.max) {
    errors.name = `Name must be at most ${FIELD_LIMITS.name.max} characters.`;
  }

  // Email
  if (!values.email || !values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  } else if (values.email.trim().length > FIELD_LIMITS.email.max) {
    errors.email = `Email must be at most ${FIELD_LIMITS.email.max} characters.`;
  }

  // Mobile
  if (!values.mobile || !values.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!MOBILE_REGEX.test(values.mobile.trim())) {
    errors.mobile = 'Mobile number can only contain digits, spaces, + and -.';
  } else {
    const digitsOnly = values.mobile.replace(/[^0-9]/g, '');
    if (digitsOnly.length < FIELD_LIMITS.mobile.min) {
      errors.mobile = `Mobile number must have at least ${FIELD_LIMITS.mobile.min} digits.`;
    } else if (digitsOnly.length > FIELD_LIMITS.mobile.max) {
      errors.mobile = `Mobile number must have at most ${FIELD_LIMITS.mobile.max} digits.`;
    }
  }

  // Country
  if (!values.country || !String(values.country).trim()) {
    errors.country = 'Country is required.';
  }

  // State
  if (!values.state || !values.state.trim()) {
    errors.state = 'State is required.';
  } else if (values.state.trim().length < FIELD_LIMITS.state.min) {
    errors.state = `State must be at least ${FIELD_LIMITS.state.min} characters.`;
  } else if (values.state.trim().length > FIELD_LIMITS.state.max) {
    errors.state = `State must be at most ${FIELD_LIMITS.state.max} characters.`;
  }

  // District
  if (!values.district || !values.district.trim()) {
    errors.district = 'District is required.';
  } else if (values.district.trim().length < FIELD_LIMITS.district.min) {
    errors.district = `District must be at least ${FIELD_LIMITS.district.min} characters.`;
  } else if (values.district.trim().length > FIELD_LIMITS.district.max) {
    errors.district = `District must be at most ${FIELD_LIMITS.district.max} characters.`;
  }

  return errors;
}

export function isValid(errors) {
  return Object.keys(errors).length === 0;
}
