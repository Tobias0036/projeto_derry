/**
 * Frontend Validation Helpers
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  return /^(?:\+?258)?8[2-7]\d{7}$/.test(cleanPhone);
}
