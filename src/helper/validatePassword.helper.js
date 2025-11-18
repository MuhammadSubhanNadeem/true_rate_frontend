export function validatePassword(password) {
  const checks = {
    length: password.length >= 12,
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
  };

  const isValid =
    checks.length &&
    checks.number &&
    checks.special &&
    checks.uppercase &&
    checks.lowercase;

  return { isValid, checks };
}
