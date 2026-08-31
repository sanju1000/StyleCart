const Favorite = require('../models/Favorite');

const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate({
      path: 'product',
      populate: [
        { path: 'brand' },
        { path: 'category' }
      ]
    });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const favoriteExists = await Favorite.findOne({ user: req.user._id, product: productId });
    
    if (favoriteExists) {
      return res.status(400).json({ message: 'Product already in favorites' });
    }

    const favorite = await Favorite.create({ user: req.user._id, product: productId });
    res.status(201).json(favorite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (favorite) {
      res.json({ message: 'Favorite removed' });
    } else {
      res.status(404).json({ message: 'Favorite not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFavorites, addFavorite, removeFavorite };
