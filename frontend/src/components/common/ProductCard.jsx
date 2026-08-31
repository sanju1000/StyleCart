import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoriteContext';
import { useCart } from '../../context/CartContext';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { isFavorited, addFavorite, removeFavorite } = useFavorites();
  const { addToCart } = useCart();
  
  if (!product) return null;
  
  const favorited = isFavorited(product._id);
  const discountedPrice = product.discount 
    ? Math.round(product.price - (product.price * product.discount / 100)) 
    : product.price;

  const imageSrc = product.image || product.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
  const brandName = product.brand?.name || product.brand || 'StyleCart';

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFavorite(product._id);
    } else {
      addFavorite(product._id);
    }
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[0] || 'M', product.colors?.[0] || 'Default', 1);
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-100/80 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 overflow-hidden flex flex-col relative">
      {/* Image Container */}
      <Link to={`/products/${product._id}`} className="block relative aspect-[4/5] bg-gray-50 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
            {product.discount}% OFF
          </div>
        )}

        {/* Action Buttons Floating Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button 
            onClick={handleFavoriteClick}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm ${
              favorited 
                ? 'bg-rose-50 text-rose-500 shadow-rose-100' 
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-rose-500 hover:scale-110'
            }`}
            title={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Quick Add To Cart Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-gray-900/90 hover:bg-indigo-600 text-white font-semibold text-xs rounded-xl backdrop-blur-sm shadow-md flex items-center justify-center gap-1.5 transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Quick Add to Bag
          </button>
        </div>
      </Link>

      {/* Content Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-indigo-600 tracking-wider uppercase truncate">
              {brandName}
            </span>
            {product.gender && (
              <span className="text-[10px] text-gray-400 capitalize font-medium bg-gray-50 px-1.5 py-0.5 rounded">
                {product.gender}
              </span>
            )}
          </div>

          <Link to={`/products/${product._id}`}>
            <h3 className="font-semibold text-gray-900 text-sm truncate hover:text-indigo-600 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold text-gray-900">₹{discountedPrice}</span>
            {product.discount > 0 && (
              <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
            )}
          </div>

          <div className="flex items-center text-xs font-semibold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">
            <Star className="w-3 h-3 fill-current mr-0.5" />
            <span>{(product.rating || 4.5).toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
