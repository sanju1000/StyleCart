const Outfit = require('../models/Outfit');

const getOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({ user: req.user._id }).sort({ createdAt: -1 }).populate('products');
    res.json(outfits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOutfitById = async (req, res) => {
  try {
    const outfit = await Outfit.findById(req.params.id).populate('products');
    if (outfit && outfit.user.toString() === req.user._id.toString()) {
      res.json(outfit);
    } else {
      res.status(404).json({ message: 'Outfit not found or not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOutfit = async (req, res) => {
  try {
    const outfitData = { ...req.body, user: req.user._id };
    const outfit = await Outfit.create(outfitData);
    res.status(201).json(outfit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOutfit = async (req, res) => {
  try {
    const outfit = await Outfit.findOne({ _id: req.params.id, user: req.user._id });
    if (outfit) {
      outfit.name = req.body.name || outfit.name;
      outfit.products = req.body.products || outfit.products;
      outfit.recommendation = req.body.recommendation || outfit.recommendation;
      
      const updatedOutfit = await outfit.save();
      res.json(updatedOutfit);
    } else {
      res.status(404).json({ message: 'Outfit not found or not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteOutfit = async (req, res) => {
  try {
    const outfit = await Outfit.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (outfit) {
      res.json({ message: 'Outfit removed' });
    } else {
      res.status(404).json({ message: 'Outfit not found or not authorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOutfits, getOutfitById, createOutfit, updateOutfit, deleteOutfit };
