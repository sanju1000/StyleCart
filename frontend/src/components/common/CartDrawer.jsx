import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Check } from 'lucide-react';

const CartDrawer = () => {
  const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 1999;
  const progressPercent = Math.min(100, Math.round((totalPrice / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);

  const discountAmount = discountApplied ? Math.round(totalPrice * 0.15) : 0;
  const shippingFee = totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : 99;
  const finalTotal = totalPrice - discountAmount + shippingFee;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'STYLE15' || promoCode.trim().toUpperCase() === 'GEMINI15') {
      setDiscountApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try STYLE15');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={closeCart} 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Your Bag</h3>
                <p className="text-xs text-gray-500">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
              </div>
            </div>
            <button 
              onClick={closeCart}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-indigo-50/70 px-5 py-3 border-b border-indigo-100/60">
            <div className="flex justify-between items-center text-xs font-semibold text-indigo-900 mb-1.5">
              <span>{remainingForFree === 0 ? '🎉 You unlocked Free Express Shipping!' : `Add ₹${remainingForFree} more for Free Shipping`}</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-indigo-200/80 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-600 to-pink-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-gray-900 mb-1">Your cart is empty</h4>
                <p className="text-sm text-gray-500 max-w-xs mb-6">Discover trendy fashion and let AI create your custom outfit.</p>
                <div className="flex flex-col gap-2 w-full max-w-xs">
                  <Link 
                    to="/products" 
                    onClick={closeCart}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition text-center shadow-sm"
                  >
                    Browse Fashion Catalog
                  </Link>
                  <Link 
                    to="/outfit-generator" 
                    onClick={closeCart}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold text-sm transition text-center shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" /> AI Outfit Generator
                  </Link>
                </div>
              </div>
            ) : (
              cartItems.map(item => {
                const img = item.product.image || item.product.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
                return (
                  <div key={item.id} className="flex gap-3.5 p-3 rounded-xl border border-gray-100 bg-white hover:border-indigo-100 transition shadow-sm">
                    <img 
                      src={img} 
                      alt={item.product.name} 
                      className="w-20 h-20 object-cover rounded-lg bg-gray-50 border border-gray-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-semibold text-indigo-600 truncate">{item.product.brand?.name || item.product.brand || 'StyleCart'}</p>
                          <h4 className="text-sm font-semibold text-gray-900 truncate leading-snug">{item.product.name}</h4>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-500 p-1 rounded transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">Size: {item.selectedSize}</span>
                        {item.selectedColor && (
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium truncate max-w-[100px]">{item.selectedColor}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 py-0.5 text-xs font-bold text-gray-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-bold text-gray-900 text-sm">₹{item.unitPrice * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-gray-50/80 space-y-3.5">
              {/* Promo code */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  placeholder="Promo (use STYLE15)"
                  className="flex-1 uppercase text-xs font-semibold px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                />
                <button 
                  type="submit"
                  className="px-3 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition"
                >
                  Apply
                </button>
              </form>
              {discountApplied && (
                <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> 15% discount applied!
                </p>
              )}
              {promoError && (
                <p className="text-xs text-red-500">{promoError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-200/60 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount (15%)</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? <span className="text-green-600 font-semibold">FREE</span> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Estimated Total</span>
                  <span className="text-indigo-600 text-base">₹{finalTotal}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-center text-sm shadow-md shadow-indigo-200 transition flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="flex justify-between text-xs text-gray-500 px-1 pt-1">
                  <button onClick={clearCart} className="hover:text-red-500 transition underline">
                    Clear Bag
                  </button>
                  <button onClick={closeCart} className="hover:text-gray-900 transition underline">
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
