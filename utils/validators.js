/**
 * Utility functions for validating user input data
 */

// Email regex pattern validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Mozambique phone number format validation
// Format supports +258 followed by 82, 83, 84, 85, 86, 87 followed by 7 digits
// Also supports just 9 digits (e.g. 841234567)
const isValidMozPhone = (phone) => {
  // Remove spaces, dashes or parentheses
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  
  // Pattern 1: +2588[2-7]XXXXXXX or 2588[2-7]XXXXXXX
  const patternFull = /^(?:\+?258)?8[2-7]\d{7}$/;
  
  return patternFull.test(cleanPhone);
};

module.exports = {
  isValidEmail,
  isValidMozPhone
};
