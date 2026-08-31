const { generateOutfit, modifyOutfit, recommendProducts, chatWithAssistant } = require('../utils/gemini');
const Product = require('../models/Product');
const StyleProfile = require('../models/StyleProfile');

const hydrateOutfitWithProducts = async (recommendation) => {
  if (!recommendation) return recommendation;

  const categories = ['top', 'bottom', 'shoes', 'accessories', 'outerwear'];
  const items = [];

  for (const cat of categories) {
    const itemData = recommendation[cat];
    if (itemData) {
      let product = null;
      if (itemData.productId) {
        product = await Product.findById(itemData.productId).populate('brand').populate('category');
      }
      if (!product && itemData.productName) {
        product = await Product.findOne({ name: new RegExp(itemData.productName, 'i') }).populate('brand').populate('category');
      }

      const itemObj = {
        category: cat.charAt(0).toUpperCase() + cat.slice(1),
        suggestion: itemData.description || itemData.productName || itemData.name || '',
        price: itemData.price || product?.price || 0,
        product: product ? {
          _id: product._id,
          name: product.name,
          price: product.price,
          discount: product.discount || 0,
          image: product.image,
          imageUrl: product.image,
          brand: product.brand?.name || product.brand || 'StyleCart',
          category: product.category?.name || product.category || ''
        } : null
      };
      items.push(itemObj);
    }
  }

  // Calculate actual total
  const calculatedTotal = items.reduce((sum, item) => sum + (item.product?.price || item.price || 0), 0);

  const formattedOutfit = {
    ...recommendation,
    items,
    totalPrice: calculatedTotal || recommendation.estimatedTotal || 0,
    estimatedTotal: calculatedTotal || recommendation.estimatedTotal || 0,
    aiDescription: recommendation.stylingTips || `Curated ${recommendation.style || 'Casual'} look tailored for ${recommendation.occasion || 'any event'}.`
  };

  return {
    outfit: formattedOutfit,
    ...formattedOutfit
  };
};

const generateOutfitHandler = async (req, res) => {
  try {
    const prefs = req.body.preferences || req.body || {};
    
    let query = {};
    if (prefs.gender && prefs.gender !== 'all') {
      const g = prefs.gender.toLowerCase();
      query.gender = { $in: [g, 'unisex'] };
    }
    if (prefs.style) {
      query.styles = { $in: [new RegExp(prefs.style, 'i')] };
    }
    if (prefs.occasion) {
      query.occasions = { $in: [new RegExp(prefs.occasion, 'i')] };
    }

    let products = await Product.find(query).limit(50).populate('brand').populate('category');
    // If strict filter yields too few, broaden query
    if (products.length < 5) {
      products = await Product.find({}).limit(50).populate('brand').populate('category');
    }

    const rawRecommendation = await generateOutfit(prefs, products);
    const hydrated = await hydrateOutfitWithProducts(rawRecommendation);
    
    res.json(hydrated);
  } catch (error) {
    console.error('generateOutfitHandler error:', error);
    res.status(500).json({ message: error.message });
  }
};

const modifyOutfitHandler = async (req, res) => {
  try {
    const existing = req.body.existingOutfit || req.body.currentOutfit || req.body.outfit || {};
    const mod = req.body.modification || req.body.instruction || req.body.message || '';
    const gender = (req.body.gender || existing.gender || 'unisex').toLowerCase();

    let products = await Product.find({ gender: { $in: [gender, 'unisex'] } }).limit(50).populate('brand').populate('category');
    if (products.length < 5) {
      products = await Product.find({}).limit(50).populate('brand').populate('category');
    }

    const rawRecommendation = await modifyOutfit(existing, mod, products);
    const hydrated = await hydrateOutfitWithProducts(rawRecommendation);
    
    res.json(hydrated);
  } catch (error) {
    console.error('modifyOutfitHandler error:', error);
    res.status(500).json({ message: error.message });
  }
};

const recommendProductsHandler = async (req, res) => {
  try {
    let userProfile = null;
    if (req.user) {
      userProfile = await StyleProfile.findOne({ user: req.user._id });
    }

    let query = {};
    if (userProfile && userProfile.gender) {
      query.gender = { $in: [userProfile.gender.toLowerCase(), 'unisex'] };
    }

    const products = await Product.find(query).limit(50).populate('brand').populate('category');
    const rawRecommendations = await recommendProducts(userProfile || {}, products);
    
    // Hydrate recommended products
    const productList = [];
    if (rawRecommendations.recommendations) {
      for (const rec of rawRecommendations.recommendations) {
        let p = null;
        if (rec.productId) {
          p = await Product.findById(rec.productId).populate('brand').populate('category');
        }
        if (p) productList.push(p);
      }
    }

    // If empty, return featured products
    if (productList.length === 0) {
      const fallbackList = await Product.find({}).sort({ rating: -1 }).limit(6).populate('brand').populate('category');
      return res.json({
        products: fallbackList,
        recommendations: fallbackList.map(p => ({ productId: p._id, productName: p.name, price: p.price, reason: 'Top rated fashion pick' })),
        explanation: 'Top picks tailored for you.'
      });
    }

    res.json({
      products: productList,
      recommendations: rawRecommendations.recommendations,
      explanation: rawRecommendations.explanation
    });
  } catch (error) {
    console.error('recommendProductsHandler error:', error);
    res.status(500).json({ message: error.message });
  }
};

const chatHandler = async (req, res) => {
  try {
    const { message, history } = req.body;
    let userProfile = null;
    if (req.user) {
      userProfile = await StyleProfile.findOne({ user: req.user._id });
    }
    
    let query = {};
    if (userProfile && userProfile.gender) {
      query.gender = { $in: [userProfile.gender.toLowerCase(), 'unisex'] };
    }

    const products = await Product.find(query).limit(30).populate('brand').populate('category');
    const rawResponse = await chatWithAssistant(message, history || [], userProfile || {}, products);
    
    // Hydrate recommended products
    const hydratedProducts = [];
    if (rawResponse.recommendedProducts) {
      for (const item of rawResponse.recommendedProducts) {
        let p = null;
        if (item.productId) {
          p = await Product.findById(item.productId).populate('brand').populate('category');
        }
        if (p) {
          hydratedProducts.push(p);
        }
      }
    }

    res.json({
      ...rawResponse,
      products: hydratedProducts
    });
  } catch (error) {
    console.error('chatHandler error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateOutfitHandler, modifyOutfitHandler, recommendProductsHandler, chatHandler };

