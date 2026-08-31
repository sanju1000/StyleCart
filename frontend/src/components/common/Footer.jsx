import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white shadow-inner mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">✨</span>
              <span className="font-bold text-xl text-indigo-600">StyleCart AI</span>
            </Link>
            <p className="text-gray-500 text-sm">
              Your personal AI-powered fashion marketplace. Discover, generate, and buy perfect outfits effortlessly.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Products</h3>
            <ul className="space-y-4">
              <li><Link to="/products?category=men" className="text-base text-gray-500 hover:text-gray-900">Men</Link></li>
              <li><Link to="/products?category=women" className="text-base text-gray-500 hover:text-gray-900">Women</Link></li>
              <li><Link to="/products" className="text-base text-gray-500 hover:text-gray-900">New Arrivals</Link></li>
              <li><Link to="/products" className="text-base text-gray-500 hover:text-gray-900">Trending</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">AI Features</h3>
            <ul className="space-y-4">
              <li><Link to="/outfit-generator" className="text-base text-gray-500 hover:text-gray-900">Outfit Generator</Link></li>
              <li><Link to="/ai-assistant" className="text-base text-gray-500 hover:text-gray-900">AI Stylist Chat</Link></li>
              <li><Link to="/style-profile" className="text-base text-gray-500 hover:text-gray-900">Style Profile</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">About</h3>
            <ul className="space-y-4">
              <li><Link to="#" className="text-base text-gray-500 hover:text-gray-900">About Us</Link></li>
              <li><Link to="#" className="text-base text-gray-500 hover:text-gray-900">Contact</Link></li>
              <li><Link to="#" className="text-base text-gray-500 hover:text-gray-900">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; 2024 StyleCart AI. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <div className="text-gray-400 hover:text-gray-500 cursor-pointer">FB</div>
            <div className="text-gray-400 hover:text-gray-500 cursor-pointer">TW</div>
            <div className="text-gray-400 hover:text-gray-500 cursor-pointer">IG</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
