const express = require('express');
const router = express.Router();
const { generateOutfitHandler, modifyOutfitHandler, recommendProductsHandler, chatHandler } = require('../controllers/aiController');
const { optionalProtect, protect } = require('../middleware/authMiddleware');

router.post('/generate-outfit', optionalProtect, generateOutfitHandler);
router.post('/modify-outfit', optionalProtect, modifyOutfitHandler);
router.post('/recommend-products', optionalProtect, recommendProductsHandler);
router.post('/chat', optionalProtect, chatHandler);

module.exports = router;

