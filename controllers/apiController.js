const ApiService = require('../services/apiService');

class ApiController {
  // General API-related status check endpoint
  static getStatus(req, res) {
    res.json({
      success: true,
      message: 'Shalumoplaces API is online and healthy.',
      timestamp: new Date()
    });
  }
}

module.exports = ApiController;
