const express = require('express');
const router = express.Router();
const { getStyleProfile, createOrUpdateStyleProfile } = require('../controllers/styleProfileController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getStyleProfile)
  .post(protect, createOrUpdateStyleProfile)
  .put(protect, createOrUpdateStyleProfile);

module.exports = router;
