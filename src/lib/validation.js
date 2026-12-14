const emailPattern = /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

export const isValidEmail = (email) => {
  if (typeof email !== 'string' || email.length > 254) return false;

  const atIndex = email.lastIndexOf('@');
  return atIndex > 0 && atIndex <= 64 && emailPattern.test(email);
};
