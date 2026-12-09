export const validators = {
  required: (value) =>
    value?.trim() ? "" : "This field is required.",

  email: (value) => {
    const email = value?.trim().toLowerCase();

    if (!email) return "Email address is required.";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    return emailRegex.test(email)
      ? ""
      : "Please enter a valid email address.";
  },

  password: (value) =>
    value?.length >= 8
      ? ""
      : "Password must contain at least 8 characters.",

  confirmPassword: (value, password) =>
    value === password ? "" : "Passwords do not match.",

  fullName: (value) =>
    value?.trim().length >= 2
      ? ""
      : "Please enter your full name.",

  verificationCode: (value) =>
    /^\d{6}$/.test(value) ? "" : "Enter a valid 6-digit code.",
};

export function validateLogin(values) {
  const errors = {};

  errors.email = validators.email(values.email);
  errors.password = validators.required(values.password);

  return Object.fromEntries(
    Object.entries(errors).filter(([, value]) => value)
  );
}

export function validateRegister(values) {
  const errors = {};

  errors.full_name = validators.fullName(values.full_name);
  errors.email = validators.email(values.email);
  errors.password = validators.password(values.password);
  errors.confirm_password = validators.confirmPassword(
    values.confirm_password,
    values.password
  );

  return Object.fromEntries(
    Object.entries(errors).filter(([, value]) => value)
  );
}