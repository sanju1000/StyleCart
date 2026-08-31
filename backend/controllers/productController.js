const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Brand = require('../models/Brand');

const getProducts = async (req, res) => {
  try {
    const { search, category, gender, brand, minPrice, maxPrice, color, size, style, occasion, rating, sort, page, limit } = req.query;
    
    let query = {};
    if (search && search.trim()) {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    // Category filter: handle ObjectId, slug, or name
    if (category && category !== 'all' && category !== '') {
      if (mongoose.Types.ObjectId.isValid(category)) {
        query.category = category;
      } else {
        const foundCategory = await Category.findOne({
          $or: [
            { slug: category.toLowerCase() },
            { name: new RegExp(`^${category}$`, 'i') }
          ]
        });
        if (foundCategory) {
          query.category = foundCategory._id;
        } else {
          // If category slug is 'men' or 'women', also match gender
          if (['men', 'women'].includes(category.toLowerCase())) {
            query.gender = { $in: [category.toLowerCase(), 'unisex'] };
          } else {
            // Category not found, match nothing
            query.category = new mongoose.Types.ObjectId();
          }
        }
      }
    }

    // Gender filter: case-insensitive
    if (gender && gender !== 'all' && gender !== '') {
      const g = gender.toLowerCase();
      query.gender = { $in: [g, 'unisex'] };
    }

    // Brand filter: handle ObjectId or name
    if (brand && brand !== 'all' && brand !== '') {
      if (mongoose.Types.ObjectId.isValid(brand)) {
        query.brand = brand;
      } else {
        const foundBrand = await Brand.findOne({
          name: new RegExp(`^${brand}$`, 'i')
        });
        if (foundBrand) {
          query.brand = foundBrand._id;
        }
      }
    }

    // Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Colors
    if (color) {
      const colorArr = color.split(',').map(c => new RegExp(c.trim(), 'i'));
      query.colors = { $in: colorArr };
    }

    // Sizes
    if (size) {
      const sizeArr = size.split(',').map(s => s.trim());
      query.sizes = { $in: sizeArr };
    }

    // Styles
    if (style) {
      const styleArr = style.split(',').map(s => new RegExp(s.trim(), 'i'));
      query.styles = { $in: styleArr };
    }

    // Occasions
    if (occasion) {
      const occArr = occasion.split(',').map(o => new RegExp(o.trim(), 'i'));
      query.occasions = { $in: occArr };
    }

    // Rating
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Sort options
    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc' || sort === 'price') sortOption = { price: 1 };
    else if (sort === 'price_desc' || sort === '-price') sortOption = { price: -1 };
    else if (sort === 'rating' || sort === '-rating') sortOption = { rating: -1 };
    else if (sort === 'newest' || sort === '-createdAt') sortOption = { createdAt: -1 };

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Number(limit) || 12);
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('brand')
      .populate('category');

    const total = await Product.countDocuments(query);

    res.json({
      products,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      total
    });
  } catch (error) {
    console.error('getProducts error:', error);
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('brand').populate('category');
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (product) {
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ rating: -1, numReviews: -1 }).limit(8).populate('brand').populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTrendingProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ numReviews: -1, rating: -1 }).limit(8).populate('brand').populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getNewArrivals = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).limit(8).populate('brand').populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getFeaturedProducts, getTrendingProducts, getNewArrivals };

