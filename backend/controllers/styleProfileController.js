const StyleProfile = require('../models/StyleProfile');

const getStyleProfile = async (req, res) => {
  try {
    const profile = await StyleProfile.findOne({ user: req.user._id });
    if (profile) {
      res.json(profile);
    } else {
      res.status(404).json({ message: 'Style profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOrUpdateStyleProfile = async (req, res) => {
  try {
    const profileData = { ...req.body, user: req.user._id, updatedAt: Date.now() };
    const profile = await StyleProfile.findOneAndUpdate(
      { user: req.user._id },
      profileData,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStyleProfile, createOrUpdateStyleProfile };
