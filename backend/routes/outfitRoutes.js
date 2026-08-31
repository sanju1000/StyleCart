const express = require('express');
const router = express.Router();
const { getOutfits, getOutfitById, createOutfit, updateOutfit, deleteOutfit } = require('../controllers/outfitController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getOutfits)
  .post(protect, createOutfit);

router.route('/:id')
  .get(protect, getOutfitById)
  .put(protect, updateOutfit)
  .delete(protect, deleteOutfit);

module.exports = router;
