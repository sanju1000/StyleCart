import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoriteContext';
import { useCart } from '../../context/CartContext';
import { 
  Sparkles, 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Shirt, 
  Compass, 
  Bot, 
  LogOut, 
  Layers, 
  Shield 
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const { totalItems, openCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-4">
          
          {/* Logo & Main Nav */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-gray-900 via-indigo-950 to-indigo-700 bg-clip-text text-transparent">
                StyleCart<span className="text-pink-500 font-black">.ai</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center space-x-1">
              <Link 
                to="/" 
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive('/') 
                    ? 'text-indigo-600 bg-indigo-50/80' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive('/products') 
                    ? 'text-indigo-600 bg-indigo-50/80' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Catalog
              </Link>
              <Link 
                to="/outfit-generator" 
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 ${
                  isActive('/outfit-generator') 
                    ? 'text-purple-600 bg-purple-50/80' 
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-pink-500" /> Outfit Generator
              </Link>
              <Link 
                to="/ai-assistant" 
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 ${
                  isActive('/ai-assistant') 
                    ? 'text-indigo-600 bg-indigo-50/80' 
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/40'
                }`}
              >
                <Bot className="w-3.5 h-3.5 text-indigo-500" /> AI Stylist
              </Link>
            </nav>
          </div>

          {/* Search Bar & Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden lg:block relative">
              <input 
                type="text" 
                placeholder="Search style, jackets, sneakers..." 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white w-60 xl:w-72 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </form>

            {/* Favorites Icon */}
            <Link 
              to="/favorites"
              className="p-2.5 text-gray-600 hover:text-rose-500 hover:bg-gray-50 rounded-full transition relative"
              title="View Favorites"
            >
              <Heart className="w-5 h-5" />
              {favorites && favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button 
              onClick={openCart}
              className="p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-full transition relative"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Account / Auth buttons */}
            <div className="hidden sm:flex items-center">
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)} 
                    className="flex items-center gap-2 p-1.5 pl-3 pr-2.5 rounded-full border border-gray-200 hover:border-indigo-200 bg-white hover:bg-gray-50 transition shadow-sm"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white text-xs font-bold flex items-center justify-center">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-bold text-gray-800 max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  </button>

                  {dropdownOpen && (
                    <div className="origin-top-right absolute right-0 mt-2 w-52 rounded-2xl shadow-xl bg-white border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-bold text-gray-900 truncate">{user.name}</p>
                        <p className="text-[11px] text-gray-500 truncate">{user.email}</p>
                      </div>

                      <Link 
                        to="/profile" 
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                      >
                        <User className="w-4 h-4" /> My Profile
                      </Link>

                      <Link 
                        to="/style-profile" 
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition"
                      >
                        <Shirt className="w-4 h-4" /> AI Style Profile
                      </Link>

                      <Link 
                        to="/saved-outfits" 
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                      >
                        <Layers className="w-4 h-4" /> Saved Outfits
                      </Link>

                      {user.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50 transition border-t border-gray-50"
                        >
                          <Shield className="w-4 h-4" /> Admin Dashboard
                        </Link>
                      )}

                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button 
                          onClick={handleLogout}
                          className="flex items-center gap-2.5 w-full px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition text-left"
                        >
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link 
                    to="/login" 
                    className="px-3.5 py-2 text-xs font-bold text-gray-700 hover:text-indigo-600 transition"
                  >
                    Log in
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-md shadow-indigo-200 transition"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMenuOpen(!menuOpen)} 
                className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <form onSubmit={handleSearch} className="relative mb-3">
            <input 
              type="text" 
              placeholder="Search fashion..." 
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </form>

          <div className="space-y-1">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">Catalog</Link>
            <Link to="/outfit-generator" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-purple-600 hover:bg-purple-50">✨ Outfit Generator</Link>
            <Link to="/ai-assistant" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-indigo-600 hover:bg-indigo-50">🤖 AI Stylist</Link>
            <Link to="/favorites" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">❤️ Favorites ({favorites.length})</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">🛍️ Bag ({totalItems})</Link>
          </div>

          <div className="border-t border-gray-100 pt-3">
            {user ? (
              <div className="space-y-1">
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">Profile ({user.name})</Link>
                <Link to="/style-profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">Style Profile</Link>
                <Link to="/saved-outfits" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50">Saved Outfits</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-bold text-indigo-600 hover:bg-indigo-50">Admin Panel</Link>
                )}
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50">Logout</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="py-2.5 text-center text-xs font-bold border border-gray-200 rounded-xl text-gray-700">Log In</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="py-2.5 text-center text-xs font-bold bg-indigo-600 text-white rounded-xl">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
