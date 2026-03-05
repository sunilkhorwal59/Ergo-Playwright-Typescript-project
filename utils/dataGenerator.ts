/**
 * Generate a random email address
 */
export const generateRandomEmail = (domain = 'test.com'): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `user_${timestamp}_${random}@${domain}`;
};

/**
 * Generate a random string of given length
 */
export const generateRandomString = (length = 10): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
};

/**
 * Generate a random number between min and max (inclusive)
 */
export const generateRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Generate a random phone number (Norwegian format)
 */
export const generateRandomPhone = (): string => {
  return `4${generateRandomNumber(10000000, 99999999)}`;
};
