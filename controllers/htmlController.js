const path = require('path');

class HtmlController {
  static getAbout(req, res) {
    res.sendFile(path.join(__dirname, '../public/html/about.html'));
  }

  static getHelp(req, res) {
    res.sendFile(path.join(__dirname, '../public/html/help.html'));
  }

  static getTerms(req, res) {
    res.sendFile(path.join(__dirname, '../public/html/terms.html'));
  }

  static getPrivacy(req, res) {
    res.sendFile(path.join(__dirname, '../public/html/privacy.html'));
  }

  static getOffline(req, res) {
    res.sendFile(path.join(__dirname, '../public/html/offline.html'));
  }
}

module.exports = HtmlController;
