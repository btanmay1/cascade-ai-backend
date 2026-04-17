/**
 * Formats a consistent API response
 * @param {boolean} success 
 * @param {any} data 
 * @param {any} error 
 * @returns {object}
 */
const formatResponse = (success, data = null, error = null) => {
  return {
    success,
    data,
    error
  };
};

module.exports = {
  formatResponse
};
