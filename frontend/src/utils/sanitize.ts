/**
 * Strip dangerous HTML tags from user-supplied strings.
 * NOTE: For robust sanitization use DOMPurify in production.
 */
export const sanitizeHtml = (input: string): string => {
  return input.replace(/<[^>]*>/g, '').trim();
};

export const sanitizeInput = (input: string): string => {
  return input.replace(/[<>"'&]/g, '').trim();
};

export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}…`;
};
