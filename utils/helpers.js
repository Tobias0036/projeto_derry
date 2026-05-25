/**
 * General helper functions
 */

const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(value);
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('pt-MZ');
};

module.exports = {
  formatCurrency,
  formatDate
};
