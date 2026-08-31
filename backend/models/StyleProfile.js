const mongoose = require('mongoose');

const styleProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  gender: String,
  ageRange: String,
  size: String,
  height: String,
  bodyType: String,
  preferredStyles: [String],
  favoriteColors: [String],
  avoidedColors: [String],
  budget: String,
  preferredOccasions: [String],
  updatedAt: { type: Date, default: Date.now }
});

const StyleProfile = mongoose.model('StyleProfile', styleProfileSchema);
module.exports = StyleProfile;
