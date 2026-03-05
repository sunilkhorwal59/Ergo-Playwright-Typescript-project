/**
 * Format date to DD/MM/YYYY
 */
export const formatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

/**
 * Get today's date as DD/MM/YYYY
 */
export const getToday = (): string => {
  return formatDate(new Date());
};

/**
 * Get a future date (days from today) as DD/MM/YYYY
 */
export const getFutureDate = (daysFromNow: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return formatDate(date);
};

/**
 * Get current timestamp as string (useful for unique naming)
 */
export const getTimestamp = (): string => {
  return Date.now().toString();
};
