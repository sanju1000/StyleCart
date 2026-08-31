import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Zap, 
  TrendingUp, 
  Flame, 
  Star, 
  Tag, 
  Compass 
} from 'lucide-react';

const HomePage = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [trending, setTrending] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [brands, setBrands] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        const [catRes, trendRes, featRes, brandRes, newRes] = await Promise.all([
          api.get('/categories').catch(() => ({ data: [] })),
          api.get('/products/trending').catch(() => ({ data: [] })),
          api.get('/products/featured').catch(() => ({ data: [] })),
          api.get('/brands').catch(() => ({ data: [] })),
          api.get('/products/new-arrivals').catch(() => ({ data: [] }))
        ]);

        setCategories(catRes.data || []);
        setTrending(Array.isArray(trendRes.data) ? trendRes.data : trendRes.data?.products || []);
        setFeatured(Array.isArray(featRes.data) ? featRes.data : featRes.data?.products || []);
        setBrands(brandRes.data || []);
        setNewArrivals(Array.isArray(newRes.data) ? newRes.data : newRes.data?.products || []);
      } catch (error) {
        console.error("Error fetching home data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  useEffect(() => {
    if (user) {
      api.post('/ai/recommend-products', {})
        .then(res => {
          setRecommendations(res.data.products || []);
        })
        .catch(err => console.error("Could not fetch recommendations", err));
    }
  }, [user]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-900 via-indigo-950 to-gray-950 text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
            <span>Next-Gen Gemini Fashion Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-5xl mx-auto leading-tight mb-6">
            Discover Your Signature Style With <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-indigo-300 bg-clip-text text-transparent">AI Precision</span>
          </h1>

          <p className="text-base sm:text-xl text-indigo-100/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Personalized outfit generation, instant wardrobe advice, and smart fashion discovery tailored to your budget and occasion.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link 
              to="/outfit-generator" 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-extrabold rounded-2xl shadow-xl shadow-pink-500/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> Generate My Outfit
            </Link>

            <Link 
              to="/products" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5" /> Explore Catalog
            </Link>
          </div>

          {/* Feature Highlights Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 pt-10 border-t border-white/10 text-left">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-pink-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Free Delivery</p>
                <p className="text-[11px] text-gray-400">On orders over ₹1,999</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">AI Stylist</p>
                <p className="text-[11px] text-gray-400">Personalized curation</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-purple-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">100% Genuine</p>
                <p className="text-[11px] text-gray-400">Direct from brands</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-emerald-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Easy Returns</p>
                <p className="text-[11px] text-gray-400">7-day doorstep pickup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase">Collections</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Shop by Category</h2>
          </div>
          <Link to="/products" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
          {categories.map(cat => {
            const img = cat.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
            return (
              <Link 
                key={cat._id || cat.slug} 
                to={`/products?category=${cat.slug || cat.name.toLowerCase()}`}
                className="group relative h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-4 border border-gray-100"
              >
                {/* Background Image with Dark Overlay */}
                <img 
                  src={img} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/40 to-transparent" />

                {/* Text Content */}
                <div className="relative z-10">
                  <div className="text-2xl mb-1">{cat.icon || '👕'}</div>
                  <h3 className="font-bold text-white text-base leading-tight group-hover:text-pink-300 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] text-gray-300 font-medium">Explore &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* AI Outfit Generator Interactive Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-pink-300 text-xs font-bold uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Instant Outfit Curations
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Never ask <span className="text-pink-400">"What do I wear?"</span> again
            </h2>
            <p className="text-indigo-100/90 text-sm sm:text-base leading-relaxed mb-8">
              Specify your occasion, desired vibe, colors, and budget. Our Gemini AI engine instantly matches real items from our store into a ready-to-wear combination.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-8">
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold">🎓 College Casual</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold">💼 Office Minimal</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold">🥂 Party Chic</span>
              <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold">☕ Date Night</span>
            </div>

            <Link 
              to="/outfit-generator"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-indigo-950 font-extrabold rounded-2xl hover:bg-gray-100 transition shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-pink-600" /> Start AI Styling Wizard
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      {trending.length > 0 && (
        <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-1.5 text-pink-600 text-xs font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4" /> Hot Right Now
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Trending Fashion</h2>
            </div>
            <Link to="/products?sort=newest" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
              See more <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {trending.slice(0, 8).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                <Star className="w-4 h-4" /> Top Rated
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Featured Collections</h2>
            </div>
            <Link to="/products?sort=rating" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
              Explore all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.slice(0, 8).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Popular Brands Showcase */}
      {brands.length > 0 && (
        <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase">Premium Labels</span>
            <h2 className="text-2xl font-extrabold text-gray-900 mt-1">Popular Brands</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {brands.map(brand => (
              <Link 
                key={brand._id}
                to={`/products?brand=${encodeURIComponent(brand.name)}`}
                className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-indigo-50 hover:border-indigo-200 transition text-center flex flex-col items-center justify-center group"
              >
                <span className="font-bold text-sm text-gray-800 group-hover:text-indigo-600 transition truncate w-full">
                  {brand.name}
                </span>
                <span className="text-[10px] text-gray-400 mt-0.5">Shop Brand</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Personalized Style Picks */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-50/60 via-purple-50/40 to-pink-50/40 rounded-3xl p-8 sm:p-10 border border-indigo-100/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-indigo-600 text-xs font-bold uppercase">
                <Sparkles className="w-4 h-4 text-pink-500" /> Curated For You
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-1">Personalized AI Picks</h2>
            </div>
            {user ? (
              <Link to="/style-profile" className="text-xs font-bold text-indigo-600 hover:underline">
                Edit Style Profile &rarr;
              </Link>
            ) : (
              <Link to="/login" className="text-xs font-bold text-indigo-600 hover:underline">
                Log in for custom styling &rarr;
              </Link>
            )}
          </div>

          {!user ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-white max-w-lg mx-auto">
              <Sparkles className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 text-lg mb-1">Create Your AI Style Profile</h3>
              <p className="text-xs text-gray-500 mb-6">
                Tell us your body type, favorite colors, preferred fit, and budget. Our stylist will personalize your feed.
              </p>
              <Link to="/register" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition inline-block">
                Get Started Free
              </Link>
            </div>
          ) : recommendations.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {recommendations.slice(0, 4).map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-white max-w-lg mx-auto">
              <p className="text-sm font-semibold text-gray-700 mb-4">Complete your style profile to unlock personalized picks!</p>
              <Link to="/style-profile" className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-md transition inline-block">
                Set Style Preferences
              </Link>
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default HomePage;
