import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useFavorites } from '../context/FavoriteContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  ShoppingBag, 
  Star, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Sparkles, 
  Send, 
  Check, 
  ArrowLeft, 
  Plus, 
  Minus,
  MessageSquare
} from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { isFavorited, addFavorite, removeFavorite } = useFavorites();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [similarProducts, setSimilarProducts] = useState([]);
  
  // AI Stylist Question state
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        if (res.data.sizes?.length > 0) setSelectedSize(res.data.sizes[0]);
        if (res.data.colors?.length > 0) setSelectedColor(res.data.colors[0]);

        // Fetch similar
        if (res.data.category) {
          const catId = res.data.category._id || res.data.category;
          api.get(`/products?category=${catId}&limit=4`)
            .then(simRes => {
              const filtered = (simRes.data.products || []).filter(p => p._id !== id);
              setSimilarProducts(filtered);
            })
            .catch(console.error);
        }

        // Fetch reviews
        api.get(`/reviews/product/${id}`)
          .then(revRes => setReviews(revRes.data || []))
          .catch(console.error);

      } catch (err) {
        console.error("Failed to load product", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAskAI = async (e) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setAiLoading(true);
    setAiResponse('');
    try {
      const res = await api.post('/ai/chat', {
        message: `About the product "${product.name}" (Price: ₹${product.price}, Category: ${product.category?.name || ''}, Colors: ${product.colors?.join(', ')}): ${aiQuestion}`
      });
      setAiResponse(res.data.response || 'This item pairs beautifully with neutral basics and minimalist footwear.');
    } catch (err) {
      setAiResponse('Stylist Tip: This versatile piece pairs best with complementary tones and clean silhouettes for an effortlessly modern look.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to leave a review.');
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await api.post('/reviews', {
        productId: id,
        rating: newRating,
        comment: newComment
      });
      setReviews([res.data, ...reviews]);
      setNewComment('');
      alert('Review posted! Thank you for your feedback.');
    } catch (err) {
      alert('Failed to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center">
        <LoadingSpinner />
        <p className="text-xs font-semibold text-gray-400 mt-4">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-24 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
        <p className="text-sm text-gray-500 mb-6">The requested fashion item could not be retrieved.</p>
        <Link to="/products" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const favorited = isFavorited(product._id);
  const discountedPrice = product.discount 
    ? Math.round(product.price - (product.price * product.discount / 100)) 
    : product.price;

  const imageSrc = product.image || product.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-6">
        <Link to="/" className="hover:text-gray-700">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-gray-700">Catalog</Link>
        <span>/</span>
        <span className="text-gray-800 truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Product Media Gallery */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 space-y-4">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gray-50 border border-gray-200/80 relative shadow-sm">
              <img 
                src={imageSrc} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-md">
                  {product.discount}% OFF
                </div>
              )}
              <button
                onClick={() => favorited ? removeFavorite(product._id) : addFavorite(product._id)}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow-md transition ${
                  favorited ? 'bg-rose-50 text-rose-500' : 'bg-white/80 text-gray-600 hover:bg-white hover:text-rose-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Product Purchase Details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wider">
                {product.brand?.name || product.brand || 'StyleCart'}
              </span>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-600 text-xs font-bold px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{(product.rating || 4.5).toFixed(1)}</span>
                <span className="text-gray-400 font-normal">({product.numReviews || 0} reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-3xl font-black text-gray-900">₹{discountedPrice}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-base text-gray-400 line-through">₹{product.price}</span>
                  <span className="text-xs font-bold text-pink-600">Save ₹{product.price - discountedPrice}</span>
                </>
              )}
            </div>
            <p className="text-[11px] text-gray-400 mt-0.5">Inclusive of all taxes</p>
          </div>

          <hr className="border-gray-100" />

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 uppercase mb-2">
                <span>Color: <span className="text-indigo-600 capitalize font-semibold">{selectedColor}</span></span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(col => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      selectedColor === col 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold' 
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 uppercase mb-2">
                <span>Select Size</span>
                <span className="text-indigo-600 cursor-pointer hover:underline text-[11px]">Size Guide</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      selectedSize === s 
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'border-gray-200 bg-white text-gray-800 hover:border-indigo-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Buy Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-gray-600 hover:bg-gray-200 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-gray-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-gray-600 hover:bg-gray-200 transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
                className="flex-1 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
            </div>
          </div>

          {/* Value Props Strip */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50/70 rounded-2xl border border-gray-100 text-center">
            <div className="flex flex-col items-center">
              <Truck className="w-4 h-4 text-indigo-600 mb-1" />
              <span className="text-[11px] font-bold text-gray-800">Free Express</span>
              <span className="text-[10px] text-gray-400">Over ₹1,999</span>
            </div>
            <div className="flex flex-col items-center">
              <RefreshCw className="w-4 h-4 text-indigo-600 mb-1" />
              <span className="text-[11px] font-bold text-gray-800">7 Days Return</span>
              <span className="text-[10px] text-gray-400">Doorstep Pickup</span>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-indigo-600 mb-1" />
              <span className="text-[11px] font-bold text-gray-800">100% Original</span>
              <span className="text-[10px] text-gray-400">Authentic Brand</span>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">About The Product</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Ask AI Stylist Widget */}
          <div className="p-5 bg-gradient-to-br from-indigo-50/80 via-purple-50/50 to-pink-50/50 rounded-2xl border border-indigo-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-pink-600" />
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Ask AI Stylist About This Piece</h4>
            </div>
            <p className="text-[11px] text-gray-500 mb-3">
              Wondering what trousers, shoes, or accessories pair with this? Ask our fashion AI!
            </p>

            <form onSubmit={handleAskAI} className="flex gap-2">
              <input 
                type="text" 
                value={aiQuestion}
                onChange={e => setAiQuestion(e.target.value)}
                placeholder="e.g. What shoes and jacket go best with this?"
                className="flex-1 px-3.5 py-2 text-xs border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button 
                type="submit"
                disabled={aiLoading || !aiQuestion.trim()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold disabled:opacity-50 transition flex items-center gap-1"
              >
                {aiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>

            {aiResponse && (
              <div className="mt-3 p-3.5 bg-white rounded-xl border border-indigo-100 text-xs text-gray-700 leading-relaxed shadow-sm">
                <span className="font-bold text-indigo-600 block mb-1">✨ Stylist Recommendation:</span>
                {aiResponse}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Customer Reviews Section */}
      <section className="mt-16 pt-12 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Customer Reviews</h2>
            <p className="text-xs text-gray-500 mt-0.5">{reviews.length} reviews from verified buyers</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Write a review */}
          <div className="lg:col-span-5 bg-gray-50/70 p-6 rounded-2xl border border-gray-100 h-fit">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Leave a Review</h3>
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setNewRating(r)}
                      className={`p-1 text-base ${r <= newRating ? 'text-amber-500' : 'text-gray-300'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">Your Thoughts</label>
                <textarea 
                  required
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder="Share feedback on fabric, fit, and style..."
                  rows="3"
                  className="w-full p-3 text-xs border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full py-2.5 bg-gray-900 hover:bg-indigo-600 text-white font-bold text-xs rounded-xl transition"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>

          {/* Review List */}
          <div className="lg:col-span-7 space-y-3">
            {reviews.length === 0 ? (
              <p className="text-xs text-gray-400 py-8 text-center bg-gray-50 rounded-2xl">
                No reviews yet. Be the first to review this piece!
              </p>
            ) : (
              reviews.map((rev, idx) => (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-gray-900">{rev.user?.name || rev.user || 'Verified Buyer'}</span>
                    <span className="text-amber-500 text-xs">{'★'.repeat(rev.rating || 5)}</span>
                  </div>
                  <p className="text-xs text-gray-600">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-gray-100">
          <h2 className="text-2xl font-black text-gray-900 mb-6">Complete The Look / Similar Styles</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {similarProducts.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetailPage;
