import { isValidEmail } from './validation';

describe('isValidEmail', () => {
  it.each([
    'student@example.edu',
    'first.last+books@example.co.uk',
  ])('accepts valid address %s', (email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    'not-an-email',
    'missing-domain@',
    'missing-tld@example',
    'two@@example.com',
    'double-dot@example..com',
    '.leading-dot@example.com',
    'trailing-dot.@example.com',
    'white space@example.com',
  ])('rejects invalid address %s', (email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});
