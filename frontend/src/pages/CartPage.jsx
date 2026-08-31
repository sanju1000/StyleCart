import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShieldCheck, Truck, RefreshCw, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const FREE_SHIPPING_THRESHOLD = 1999;
  const discountAmount = discountApplied ? Math.round(totalPrice * 0.15) : 0;
  const shippingFee = totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : 99;
  const finalTotal = totalPrice - discountAmount + shippingFee;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'STYLE15' || promoCode.trim().toUpperCase() === 'GEMINI15') {
      setDiscountApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Use STYLE15 for 15% off.');
    }
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert('Please fill out all required shipping details.');
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Order Confirmed</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-4 mb-2">Thank you for your order!</h1>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          Your order has been received. Our style logistics team is preparing your fashion pieces for express dispatch.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 max-w-md mx-auto mb-8 text-left space-y-2 text-sm text-gray-700">
          <div className="flex justify-between">
            <span className="text-gray-500">Order Reference:</span>
            <span className="font-mono font-bold">#SC-{Math.floor(100000 + Math.random() * 900000)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Payment:</span>
            <span className="font-semibold">{formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI / Card'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Shipping to:</span>
            <span className="font-medium truncate max-w-[200px]">{formData.address}, {formData.city}</span>
          </div>
        </div>
        <div className="flex justify-center gap-4">
          <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-md">
            Continue Shopping
          </Link>
          <Link to="/outfit-generator" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-6 py-3 rounded-xl transition shadow-md flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Generate New Outfit
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400 mb-6">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Shopping Bag is Empty</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          Explore our fashion catalog or ask our AI stylist to curate an outfit for your next occasion.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-md">
            Browse Products
          </Link>
          <Link to="/outfit-generator" className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-xl transition shadow-md">
            AI Outfit Generator
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/products" className="text-gray-500 hover:text-gray-900 transition p-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Shopping Bag & Checkout</h1>
          <p className="text-sm text-gray-500">{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Cart Items + Shipping Form */}
        <div className="lg:col-span-7 space-y-8">
          {/* Items */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-600" /> Cart Items
            </h2>
            <div className="divide-y divide-gray-100">
              {cartItems.map(item => {
                const img = item.product.image || item.product.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
                return (
                  <div key={item.id} className="py-4 flex gap-4 items-center">
                    <img 
                      src={img} 
                      alt={item.product.name} 
                      className="w-20 h-20 object-cover rounded-xl bg-gray-50 border border-gray-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-indigo-600">{item.product.brand?.name || item.product.brand || 'StyleCart'}</p>
                      <h4 className="text-base font-bold text-gray-900 truncate">{item.product.name}</h4>
                      <div className="flex gap-2 mt-1 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">Size: {item.selectedSize}</span>
                        {item.selectedColor && (
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">Color: {item.selectedColor}</span>
                        )}
                      </div>
                      <div className="mt-2 text-sm font-bold text-gray-900">
                        ₹{item.unitPrice} <span className="text-xs text-gray-400 font-normal">each</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{item.unitPrice * item.quantity}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-500 hover:underline mt-1 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-indigo-600" /> Delivery Address
            </h2>
            <form onSubmit={handleCheckout} id="checkout-form" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Phone Number *</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">PIN Code *</label>
                <input 
                  type="text" 
                  required
                  value={formData.pincode}
                  onChange={e => setFormData({ ...formData, pincode: e.target.value })}
                  placeholder="e.g. 560001"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Street Address / Flat No *</label>
                <input 
                  type="text" 
                  required
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  placeholder="e.g. 42, 4th Cross, Indiranagar"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">City *</label>
                <input 
                  type="text" 
                  required
                  value={formData.city}
                  onChange={e => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Bengaluru"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 mt-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${formData.paymentMethod === 'cod' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-200'}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="cod" 
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="text-indigo-600"
                    />
                    <span className="text-sm font-semibold text-gray-900">Cash on Delivery</span>
                  </label>
                  <label className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${formData.paymentMethod === 'online' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-200'}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="online" 
                      checked={formData.paymentMethod === 'online'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'online' })}
                      className="text-indigo-600"
                    />
                    <span className="text-sm font-semibold text-gray-900">UPI / Card (Demo)</span>
                  </label>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
              <input 
                type="text" 
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                placeholder="Discount code (STYLE15)"
                className="flex-1 uppercase text-xs font-semibold px-3.5 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <button 
                type="submit"
                className="px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition"
              >
                Apply
              </button>
            </form>
            {discountApplied && (
              <p className="text-xs text-green-600 font-semibold mb-3">✓ 15% discount applied successfully!</p>
            )}
            {promoError && (
              <p className="text-xs text-red-500 mb-3">{promoError}</p>
            )}

            <div className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-gray-900">₹{totalPrice}</span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Promo Discount (15%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Standard Delivery</span>
                <span>{shippingFee === 0 ? <span className="text-green-600 font-semibold">FREE</span> : `₹${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-gray-900 pt-3 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="text-indigo-600 text-xl">₹{finalTotal}</span>
              </div>
            </div>

            <button 
              type="submit"
              form="checkout-form"
              className="w-full mt-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl text-base shadow-lg shadow-indigo-200 transition"
            >
              Place Order (₹{finalTotal})
            </button>

            <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
              <div className="flex items-center gap-3 text-xs text-gray-600">
                <ShieldCheck className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <span>100% Secure Checkout with 256-bit encryption</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-600">
                <Truck className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <span>Fast 3-5 days delivery across India</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-600">
                <RefreshCw className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <span>Easy 7-day hassle-free return guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
