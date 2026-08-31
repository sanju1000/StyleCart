const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Product = require('../models/Product');
const User = require('../models/User');
const connectDB = require('../config/db');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await Category.deleteMany();
    await Brand.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@123', salt);
    await User.create({
      name: 'StyleCart Admin',
      email: 'admin@stylecart.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created');

    // Create Categories
    const categoriesData = [
      { name: 'Men', slug: 'men', icon: '👔', image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&auto=format&fit=crop&q=80' },
      { name: 'Women', slug: 'women', icon: '👗', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80' },
      { name: 'Shirts', slug: 'shirts', icon: '👔', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80' },
      { name: 'T-Shirts', slug: 't-shirts', icon: '👕', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80' },
      { name: 'Jeans', slug: 'jeans', icon: '👖', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80' },
      { name: 'Trousers', slug: 'trousers', icon: '🩳', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80' },
      { name: 'Dresses', slug: 'dresses', icon: '💃', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80' },
      { name: 'Jackets', slug: 'jackets', icon: '🧥', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80' },
      { name: 'Shoes', slug: 'shoes', icon: '👟', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80' },
      { name: 'Accessories', slug: 'accessories', icon: '🕶️', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80' }
    ];
    const createdCategories = await Category.insertMany(categoriesData);
    console.log('Categories created');

    const getCategory = (slug) => createdCategories.find(c => c.slug === slug)._id;

    // Create Brands
    const brandsData = [
      { name: 'Zara', description: 'Fast fashion brand' },
      { name: 'H&M', description: 'Affordable fashion' },
      { name: 'Levi\'s', description: 'Denim experts' },
      { name: 'Nike', description: 'Sportswear brand' },
      { name: 'Adidas', description: 'Sportswear and street style' },
      { name: 'Puma', description: 'Sportswear' },
      { name: 'FabIndia', description: 'Traditional and ethnic wear' },
      { name: 'Roadster', description: 'Casual wear' }
    ];
    const createdBrands = await Brand.insertMany(brandsData);
    console.log('Brands created');

    const getBrand = (name) => createdBrands.find(b => b.name === name)._id;

    // Create Products
    const productsData = [
      // Men's T-Shirts
      { name: 'Black Oversized T-Shirt', brand: getBrand('Zara'), category: getCategory('t-shirts'), price: 799, discount: 10, gender: 'men', sizes: ['S','M','L','XL','XXL'], colors: ['Black'], styles: ['Casual','Streetwear'], occasions: ['College','Casual outing'], stock: 50, rating: 4.5, numReviews: 120, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80' },
      { name: 'White Classic T-Shirt', brand: getBrand('H&M'), category: getCategory('t-shirts'), price: 599, gender: 'men', sizes: ['M','L','XL'], colors: ['White'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 100, rating: 4.2, numReviews: 85, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80' },
      { name: 'Navy Blue Graphic Tee', brand: getBrand('Roadster'), category: getCategory('t-shirts'), price: 699, gender: 'men', sizes: ['S','M','L'], colors: ['Navy Blue'], styles: ['Casual'], occasions: ['College'], stock: 40, rating: 4.0, numReviews: 45, image: 'https://images.unsplash.com/photo-1583743814966-8d20eb5be2f4?w=600&auto=format&fit=crop&q=80' },
      { name: 'Red Polo T-Shirt', brand: getBrand('Puma'), category: getCategory('t-shirts'), price: 899, gender: 'men', sizes: ['M','L'], colors: ['Red'], styles: ['Smart Casual'], occasions: ['Casual outing'], stock: 60, rating: 4.3, numReviews: 55, image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&auto=format&fit=crop&q=80' },
      { name: 'Grey V-Neck T-Shirt', brand: getBrand('H&M'), category: getCategory('t-shirts'), price: 499, gender: 'men', sizes: ['S','M','L','XL'], colors: ['Grey'], styles: ['Casual'], occasions: ['Lounge'], stock: 80, rating: 4.1, numReviews: 30, image: 'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600&auto=format&fit=crop&q=80' },
      
      // Men's Shirts
      { name: 'White Formal Shirt', brand: getBrand('Zara'), category: getCategory('shirts'), price: 1299, gender: 'men', sizes: ['38','40','42'], colors: ['White'], styles: ['Formal','Smart Casual'], occasions: ['Office','Wedding'], stock: 30, rating: 4.6, numReviews: 95, image: 'https://images.unsplash.com/photo-1620012253295-c15c429fbb41?w=600&auto=format&fit=crop&q=80' },
      { name: 'Light Blue Oxford Shirt', brand: getBrand('H&M'), category: getCategory('shirts'), price: 1499, gender: 'men', sizes: ['39','40','42'], colors: ['Light Blue'], styles: ['Formal'], occasions: ['Office'], stock: 45, rating: 4.7, numReviews: 110, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80' },
      { name: 'Checkered Casual Shirt', brand: getBrand('Roadster'), category: getCategory('shirts'), price: 999, gender: 'men', sizes: ['38','40','42','44'], colors: ['Red', 'Black'], styles: ['Casual'], occasions: ['Casual outing'], stock: 70, rating: 4.2, numReviews: 65, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Slim Fit Shirt', brand: getBrand('Zara'), category: getCategory('shirts'), price: 1399, gender: 'men', sizes: ['38','40'], colors: ['Black'], styles: ['Formal','Party'], occasions: ['Office','Party'], stock: 25, rating: 4.4, numReviews: 80, image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&auto=format&fit=crop&q=80' },
      { name: 'Linen Casual Shirt', brand: getBrand('FabIndia'), category: getCategory('shirts'), price: 1599, gender: 'men', sizes: ['40','42'], colors: ['Beige'], styles: ['Casual','Ethnic'], occasions: ['Casual outing','Festival'], stock: 20, rating: 4.8, numReviews: 40, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80' },
      
      // Men's Jeans
      { name: 'Blue Straight Fit Jeans', brand: getBrand('Levi\'s'), category: getCategory('jeans'), price: 1499, gender: 'men', sizes: ['30','32','34','36'], colors: ['Blue'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 100, rating: 4.7, numReviews: 180, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Skinny Jeans', brand: getBrand('Zara'), category: getCategory('jeans'), price: 1699, gender: 'men', sizes: ['28','30','32'], colors: ['Black'], styles: ['Casual','Streetwear'], occasions: ['Casual outing','Party'], stock: 60, rating: 4.3, numReviews: 90, image: 'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&auto=format&fit=crop&q=80' },
      { name: 'Grey Slim Fit Jeans', brand: getBrand('H&M'), category: getCategory('jeans'), price: 1399, gender: 'men', sizes: ['30','32','34'], colors: ['Grey'], styles: ['Casual'], occasions: ['College'], stock: 40, rating: 4.1, numReviews: 50, image: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&auto=format&fit=crop&q=80' },
      { name: 'Ripped Blue Jeans', brand: getBrand('Roadster'), category: getCategory('jeans'), price: 1299, gender: 'men', sizes: ['30','32'], colors: ['Blue'], styles: ['Streetwear'], occasions: ['Casual outing'], stock: 35, rating: 4.0, numReviews: 45, image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=600&auto=format&fit=crop&q=80' },
      { name: 'Dark Wash Denim', brand: getBrand('Levi\'s'), category: getCategory('jeans'), price: 1899, gender: 'men', sizes: ['32','34','36'], colors: ['Dark Blue'], styles: ['Casual','Smart Casual'], occasions: ['Office','Casual outing'], stock: 80, rating: 4.8, numReviews: 150, image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&auto=format&fit=crop&q=80' },
      
      // Men's Trousers
      { name: 'Black Formal Trousers', brand: getBrand('Zara'), category: getCategory('trousers'), price: 1299, gender: 'men', sizes: ['30','32','34'], colors: ['Black'], styles: ['Formal'], occasions: ['Office','Wedding'], stock: 50, rating: 4.5, numReviews: 70, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80' },
      { name: 'Khaki Chinos', brand: getBrand('H&M'), category: getCategory('trousers'), price: 1199, gender: 'men', sizes: ['32','34','36'], colors: ['Khaki'], styles: ['Smart Casual'], occasions: ['Office','Casual outing'], stock: 65, rating: 4.4, numReviews: 85, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop&q=80' },
      { name: 'Navy Blue Trousers', brand: getBrand('Zara'), category: getCategory('trousers'), price: 1399, gender: 'men', sizes: ['30','32','34'], colors: ['Navy Blue'], styles: ['Formal'], occasions: ['Office'], stock: 40, rating: 4.6, numReviews: 60, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80' },
      { name: 'Grey Wool Blend Trousers', brand: getBrand('H&M'), category: getCategory('trousers'), price: 1599, gender: 'men', sizes: ['32','34'], colors: ['Grey'], styles: ['Formal'], occasions: ['Wedding','Office'], stock: 20, rating: 4.3, numReviews: 35, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80' },
      { name: 'Olive Green Cargos', brand: getBrand('Roadster'), category: getCategory('trousers'), price: 1099, gender: 'men', sizes: ['30','32','34'], colors: ['Olive Green'], styles: ['Streetwear','Casual'], occasions: ['Casual outing'], stock: 70, rating: 4.2, numReviews: 90, image: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=600&auto=format&fit=crop&q=80' },
      
      // Men's Jackets
      { name: 'Black Bomber Jacket', brand: getBrand('Zara'), category: getCategory('jackets'), price: 2999, gender: 'men', sizes: ['M','L','XL'], colors: ['Black'], styles: ['Casual','Streetwear'], occasions: ['Casual outing','Party'], stock: 30, rating: 4.7, numReviews: 110, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80' },
      { name: 'Denim Jacket', brand: getBrand('Levi\'s'), category: getCategory('jackets'), price: 2499, gender: 'men', sizes: ['S','M','L'], colors: ['Blue'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 45, rating: 4.6, numReviews: 130, image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80' },
      { name: 'Navy Blazer', brand: getBrand('Zara'), category: getCategory('jackets'), price: 3999, gender: 'men', sizes: ['38','40','42'], colors: ['Navy Blue'], styles: ['Formal','Smart Casual'], occasions: ['Office','Wedding','Party'], stock: 20, rating: 4.8, numReviews: 75, image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&auto=format&fit=crop&q=80' },
      { name: 'Olive Green Puffer Jacket', brand: getBrand('H&M'), category: getCategory('jackets'), price: 3499, gender: 'men', sizes: ['M','L'], colors: ['Olive Green'], styles: ['Casual'], occasions: ['Travel'], stock: 15, rating: 4.4, numReviews: 40, image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80' },
      { name: 'Yellow Hoodie', brand: getBrand('Nike'), category: getCategory('jackets'), price: 2199, gender: 'men', sizes: ['M','L','XL'], colors: ['Yellow'], styles: ['Casual','Sporty'], occasions: ['College','Casual outing'], stock: 50, rating: 4.5, numReviews: 85, image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80' },
      
      // Men's Shoes
      { name: 'White Sneakers', brand: getBrand('Nike'), category: getCategory('shoes'), price: 1999, gender: 'men', sizes: ['7','8','9','10'], colors: ['White'], styles: ['Casual','Sporty'], occasions: ['College','Casual outing'], stock: 120, rating: 4.8, numReviews: 200, image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Leather Formal Shoes', brand: getBrand('Zara'), category: getCategory('shoes'), price: 2999, gender: 'men', sizes: ['8','9','10'], colors: ['Black'], styles: ['Formal'], occasions: ['Office','Wedding'], stock: 40, rating: 4.6, numReviews: 65, image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80' },
      { name: 'Blue Running Shoes', brand: getBrand('Adidas'), category: getCategory('shoes'), price: 2499, gender: 'men', sizes: ['7','8','9','10'], colors: ['Blue'], styles: ['Sporty'], occasions: ['Gym','Casual outing'], stock: 85, rating: 4.5, numReviews: 150, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80' },
      { name: 'Brown Casual Loafers', brand: getBrand('H&M'), category: getCategory('shoes'), price: 1799, gender: 'men', sizes: ['8','9'], colors: ['Brown'], styles: ['Smart Casual'], occasions: ['Office','Casual outing'], stock: 50, rating: 4.3, numReviews: 45, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Chelsea Boots', brand: getBrand('Zara'), category: getCategory('shoes'), price: 3499, gender: 'men', sizes: ['9','10'], colors: ['Black'], styles: ['Formal','Smart Casual'], occasions: ['Party','Casual outing'], stock: 25, rating: 4.7, numReviews: 55, image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&auto=format&fit=crop&q=80' },
      
      // Women's Dresses
      { name: 'Floral Midi Dress', brand: getBrand('Zara'), category: getCategory('dresses'), price: 1999, gender: 'women', sizes: ['S','M','L'], colors: ['Pink', 'White'], styles: ['Casual','Party'], occasions: ['Date','Casual outing','Party'], stock: 45, rating: 4.6, numReviews: 120, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Bodycon Dress', brand: getBrand('H&M'), category: getCategory('dresses'), price: 2499, gender: 'women', sizes: ['XS','S','M'], colors: ['Black'], styles: ['Party'], occasions: ['Party','Date'], stock: 30, rating: 4.8, numReviews: 95, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80' },
      { name: 'White Maxi Dress', brand: getBrand('FabIndia'), category: getCategory('dresses'), price: 2299, gender: 'women', sizes: ['M','L','XL'], colors: ['White'], styles: ['Casual','Boho'], occasions: ['Travel','Casual outing'], stock: 35, rating: 4.4, numReviews: 60, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80' },
      { name: 'Red Wrap Dress', brand: getBrand('Zara'), category: getCategory('dresses'), price: 1799, gender: 'women', sizes: ['S','M'], colors: ['Red'], styles: ['Party','Casual'], occasions: ['Date','Party'], stock: 20, rating: 4.5, numReviews: 70, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80' },
      { name: 'Blue Denim Pinafore', brand: getBrand('Levi\'s'), category: getCategory('dresses'), price: 1899, gender: 'women', sizes: ['S','M','L'], colors: ['Blue'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 40, rating: 4.2, numReviews: 55, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80' },
      
      // Women's Tops
      { name: 'White Crop Top', brand: getBrand('H&M'), category: getCategory('t-shirts'), price: 699, gender: 'women', sizes: ['XS','S','M'], colors: ['White'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 80, rating: 4.3, numReviews: 110, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Spaghetti Strap Top', brand: getBrand('Zara'), category: getCategory('t-shirts'), price: 599, gender: 'women', sizes: ['S','M'], colors: ['Black'], styles: ['Casual','Party'], occasions: ['Party','Casual outing'], stock: 65, rating: 4.5, numReviews: 85, image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=600&auto=format&fit=crop&q=80' },
      { name: 'Striped Crop Shirt', brand: getBrand('Roadster'), category: getCategory('shirts'), price: 899, gender: 'women', sizes: ['S','M','L'], colors: ['Blue', 'White'], styles: ['Casual'], occasions: ['College'], stock: 50, rating: 4.1, numReviews: 45, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80' },
      { name: 'Pink Satin Blouse', brand: getBrand('Zara'), category: getCategory('shirts'), price: 1499, gender: 'women', sizes: ['M','L'], colors: ['Pink'], styles: ['Formal','Party'], occasions: ['Office','Party'], stock: 25, rating: 4.7, numReviews: 60, image: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=600&auto=format&fit=crop&q=80' },
      { name: 'Green V-neck Sweater', brand: getBrand('H&M'), category: getCategory('t-shirts'), price: 1299, gender: 'women', sizes: ['S','M','L'], colors: ['Green'], styles: ['Casual'], occasions: ['College','Office'], stock: 40, rating: 4.4, numReviews: 50, image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&auto=format&fit=crop&q=80' },
      
      // Women's Jeans
      { name: 'High Waist Blue Jeans', brand: getBrand('Levi\'s'), category: getCategory('jeans'), price: 1599, gender: 'women', sizes: ['26','28','30'], colors: ['Blue'], styles: ['Casual'], occasions: ['College','Casual outing'], stock: 90, rating: 4.8, numReviews: 160, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Flared Jeans', brand: getBrand('Zara'), category: getCategory('jeans'), price: 1799, gender: 'women', sizes: ['28','30','32'], colors: ['Black'], styles: ['Party','Casual'], occasions: ['Party','Casual outing'], stock: 55, rating: 4.6, numReviews: 100, image: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&auto=format&fit=crop&q=80' },
      { name: 'White Straight Leg Jeans', brand: getBrand('H&M'), category: getCategory('jeans'), price: 1499, gender: 'women', sizes: ['26','28','30'], colors: ['White'], styles: ['Casual'], occasions: ['Casual outing'], stock: 45, rating: 4.3, numReviews: 70, image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&auto=format&fit=crop&q=80' },
      { name: 'Distressed Boyfriend Jeans', brand: getBrand('Roadster'), category: getCategory('jeans'), price: 1399, gender: 'women', sizes: ['28','30','32'], colors: ['Blue'], styles: ['Streetwear'], occasions: ['Casual outing'], stock: 60, rating: 4.2, numReviews: 65, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80' },
      { name: 'Grey Mom Jeans', brand: getBrand('Levi\'s'), category: getCategory('jeans'), price: 1699, gender: 'women', sizes: ['26','28','30'], colors: ['Grey'], styles: ['Casual'], occasions: ['College'], stock: 50, rating: 4.5, numReviews: 80, image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80' },
      
      // Women's Shoes
      { name: 'White Platform Sneakers', brand: getBrand('Puma'), category: getCategory('shoes'), price: 2299, gender: 'women', sizes: ['5','6','7'], colors: ['White'], styles: ['Casual','Sporty'], occasions: ['College','Casual outing'], stock: 75, rating: 4.7, numReviews: 140, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80' },
      { name: 'Black Block Heels', brand: getBrand('Zara'), category: getCategory('shoes'), price: 1999, gender: 'women', sizes: ['6','7','8'], colors: ['Black'], styles: ['Party','Formal'], occasions: ['Party','Office'], stock: 40, rating: 4.5, numReviews: 90, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80' },
      { name: 'Tan Ankle Boots', brand: getBrand('H&M'), category: getCategory('shoes'), price: 2799, gender: 'women', sizes: ['5','6','7'], colors: ['Tan'], styles: ['Smart Casual'], occasions: ['Travel','Casual outing'], stock: 30, rating: 4.6, numReviews: 75, image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&auto=format&fit=crop&q=80' },
      { name: 'Beige Pointed Flats', brand: getBrand('Zara'), category: getCategory('shoes'), price: 1499, gender: 'women', sizes: ['6','7','8'], colors: ['Beige'], styles: ['Formal','Casual'], occasions: ['Office','Casual outing'], stock: 55, rating: 4.4, numReviews: 60, image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600&auto=format&fit=crop&q=80' },
      { name: 'Pink Running Shoes', brand: getBrand('Nike'), category: getCategory('shoes'), price: 3199, gender: 'women', sizes: ['6','7'], colors: ['Pink'], styles: ['Sporty'], occasions: ['Gym','Running'], stock: 45, rating: 4.8, numReviews: 110, image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80' },
      
      // Accessories (Unisex/Mixed)
      { name: 'Minimal Black Watch', brand: getBrand('Zara'), category: getCategory('accessories'), price: 1499, gender: 'unisex', sizes: ['One Size'], colors: ['Black'], styles: ['Minimal','Formal','Casual'], occasions: ['Office','College','Casual outing'], stock: 60, rating: 4.6, numReviews: 130, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80' },
      { name: 'Brown Leather Belt', brand: getBrand('Levi\'s'), category: getCategory('accessories'), price: 699, gender: 'unisex', sizes: ['M','L'], colors: ['Brown'], styles: ['Formal','Casual'], occasions: ['Office','Casual outing'], stock: 100, rating: 4.4, numReviews: 95, image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&auto=format&fit=crop&q=80' },
      { name: 'Classic Sunglasses', brand: getBrand('Roadster'), category: getCategory('accessories'), price: 999, gender: 'unisex', sizes: ['One Size'], colors: ['Black'], styles: ['Casual','Travel'], occasions: ['Travel','Casual outing'], stock: 80, rating: 4.5, numReviews: 110, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80' },
      { name: 'Canvas Backpack', brand: getBrand('Puma'), category: getCategory('accessories'), price: 1299, gender: 'unisex', sizes: ['One Size'], colors: ['Navy Blue'], styles: ['Casual','Sporty'], occasions: ['College','Travel'], stock: 70, rating: 4.3, numReviews: 85, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80' },
      { name: 'Silver Hoop Earrings', brand: getBrand('H&M'), category: getCategory('accessories'), price: 499, gender: 'women', sizes: ['One Size'], colors: ['Silver'], styles: ['Casual','Party'], occasions: ['Date','Party','Casual outing'], stock: 150, rating: 4.2, numReviews: 70, image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&auto=format&fit=crop&q=80' }
    ];
    const createdProducts = await Product.insertMany(productsData);
    console.log(`${createdProducts.length} Products created`);

    console.log('Seed data imported successfully');
    process.exit();
  } catch (error) {
    console.error(`Error with seed data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
