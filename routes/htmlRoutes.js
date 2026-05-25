const express = require('express');
const router = express.Router();
const HtmlController = require('../controllers/htmlController');

router.get('/about', HtmlController.getAbout);
router.get('/help', HtmlController.getHelp);
router.get('/terms', HtmlController.getTerms);
router.get('/privacy', HtmlController.getPrivacy);
router.get('/offline', HtmlController.getOffline);

module.exports = router;
