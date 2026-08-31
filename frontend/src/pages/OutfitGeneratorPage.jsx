import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { 
  Sparkles, 
  ShoppingBag, 
  Bookmark, 
  Check, 
  RefreshCw, 
  ArrowRight, 
  DollarSign, 
  Palette, 
  Sliders, 
  Shirt, 
  Layers, 
  Eye, 
  Zap, 
  Heart 
} from 'lucide-react';

const OutfitGeneratorPage = () => {
  const { addToCart } = useCart();

  const [params, setParams] = useState({
    occasion: 'Casual outing',
    style: 'Streetwear',
    budget: '3500',
    gender: 'men',
    colorPrefs: 'Black, White, Earth tones',
    additionalInfo: ''
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [modifying, setModifying] = useState(false);
  const [modInstruction, setModInstruction] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [outfitName, setOutfitName] = useState('');
  const [addedAllToCart, setAddedAllToCart] = useState(false);

  const occasions = ['Casual outing', 'College', 'Office', 'Party', 'Date', 'Wedding', 'Travel', 'Gym'];
  const styles = ['Casual', 'Streetwear', 'Formal', 'Smart Casual', 'Minimal', 'Party', 'Athleisure', 'Traditional'];
  const quickModifications = [
    'Make it under ₹2,500',
    'Add a jacket or layer',
    'Change bottom to black denim',
    'Make it more formal for dinner',
    'Switch to white sneakers'
  ];

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setResult(null);
    setSaveSuccess(false);
    setAddedAllToCart(false);

    try {
      const payload = {
        preferences: params,
        ...params
      };
      const res = await api.post('/ai/generate-outfit', payload);
      const data = res.data.outfit || res.data;
      setResult(data);
      setOutfitName(`${params.occasion} ${params.style} Ensemble`);
    } catch (err) {
      console.error("Generate error:", err);
      alert("Failed to generate outfit. Please check connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleModify = async (customText) => {
    const textToUse = customText || modInstruction;
    if (!textToUse) return;

    setModifying(true);
    setSaveSuccess(false);
    setAddedAllToCart(false);

    try {
      const res = await api.post('/ai/modify-outfit', {
        existingOutfit: result,
        currentOutfit: result,
        modification: textToUse,
        instruction: textToUse,
        gender: params.gender
      });
      const data = res.data.outfit || res.data;
      setResult(data);
      setModInstruction('');
    } catch (err) {
      console.error("Modify error:", err);
      alert("Failed to modify outfit.");
    } finally {
      setModifying(false);
    }
  };

  const handleSave = async () => {
    try {
      const productIds = result.items 
        ? result.items.map(i => i.product?._id).filter(Boolean)
        : (result.productIds || []);

      await api.post('/outfits', {
        name: outfitName || 'AI Styled Outfit',
        occasion: params.occasion || result.occasion,
        style: params.style || result.style,
        budget: Number(params.budget) || result.totalPrice || result.estimatedTotal || 0,
        products: productIds,
        recommendation: result
      });
      setSaveSuccess(true);
    } catch (err) {
      console.error("Save error:", err);
      alert("Please login to save this outfit to your wardrobe!");
    }
  };

  const handleAddAllToCart = () => {
    if (!result || !result.items) return;

    result.items.forEach(item => {
      if (item.product) {
        addToCart(item.product, item.product.sizes?.[0] || 'M', item.product.colors?.[0] || 'Default', 1);
      }
    });

    setAddedAllToCart(true);
    setTimeout(() => setAddedAllToCart(false), 3000);
  };

  const getItemCategoryEmoji = (category) => {
    const c = (category || '').toLowerCase();
    if (c.includes('top') || c.includes('shirt') || c.includes('tee')) return '👕';
    if (c.includes('bottom') || c.includes('jean') || c.includes('trouser')) return '👖';
    if (c.includes('shoe') || c.includes('sneaker')) return '👟';
    if (c.includes('outer') || c.includes('jacket')) return '🧥';
    return '🕶️';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" /> Powered by Gemini Generative AI
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
          Personalized AI Outfit Generator
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Tell us where you're going and what style you love. We'll curate a full look using real products from our fashion store.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Parameter Selector */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-600" /> Style Parameters
            </h2>

            <form onSubmit={handleGenerate} className="space-y-5">
              
              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Gender</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'men', label: 'Men 👔' },
                    { id: 'women', label: 'Women 👗' },
                    { id: 'unisex', label: 'Unisex ✨' }
                  ].map(g => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setParams({ ...params, gender: g.id })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition ${
                        params.gender === g.id 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Occasion</label>
                <div className="flex flex-wrap gap-1.5">
                  {occasions.map(occ => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setParams({ ...params, occasion: occ })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        params.occasion === occ 
                          ? 'bg-indigo-50 border-indigo-600 text-indigo-700 font-bold' 
                          : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Vibe */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Style Vibe</label>
                <div className="flex flex-wrap gap-1.5">
                  {styles.map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setParams({ ...params, style: st })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        params.style === st 
                          ? 'bg-purple-50 border-purple-600 text-purple-700 font-bold' 
                          : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Target Budget (₹)</label>
                  <span className="text-sm font-extrabold text-indigo-600">₹{Number(params.budget || 0).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="10000" 
                  step="500"
                  value={params.budget} 
                  onChange={e => setParams({ ...params, budget: e.target.value })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>₹1,000</span>
                  <span>₹5,000</span>
                  <span>₹10,000+</span>
                </div>
              </div>

              {/* Preferred Colors */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Color Palette / Preferences</label>
                <input 
                  type="text" 
                  value={params.colorPrefs}
                  onChange={e => setParams({ ...params, colorPrefs: e.target.value })}
                  placeholder="e.g. Earth tones, Black, White, Pastel"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Extra instructions */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Styling Notes (Optional)</label>
                <textarea 
                  value={params.additionalInfo}
                  onChange={e => setParams({ ...params, additionalInfo: e.target.value })}
                  placeholder="e.g. Prefer relaxed fits, lightweight fabric for summer weather..."
                  rows="2"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Submit */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Curating Look...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Generate Complete Outfit
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Output: Curated Look Showcase */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-16 text-center shadow-sm flex flex-col items-center justify-center min-h-[480px]">
              <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing Catalog & Fashion Trends...</h3>
              <p className="text-xs text-gray-500 max-w-sm">
                Gemini is coordinating complementary tops, bottoms, shoes, and accessories within your budget.
              </p>
            </div>
          ) : result ? (
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-md">
              
              {/* Card Header Gradient */}
              <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-gray-950 p-6 sm:p-8 text-white relative">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {result.occasion || params.occasion}
                    </span>
                    <span className="bg-pink-500/80 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {result.style || params.style}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-indigo-200 block">Estimated Total</span>
                    <span className="text-2xl font-black text-white">₹{result.totalPrice || result.estimatedTotal || 0}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-2">AI Curated Ensemble</h3>
                <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed max-w-2xl">
                  {result.aiDescription || result.stylingTips}
                </p>

                {/* Color Palette visualization */}
                {result.colorPalette && result.colorPalette.length > 0 && (
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[11px] text-indigo-200 font-semibold">Palette:</span>
                    <div className="flex gap-1.5">
                      {result.colorPalette.map((col, idx) => (
                        <div 
                          key={idx} 
                          className="w-5 h-5 rounded-full border border-white/40 shadow-sm"
                          style={{ backgroundColor: col }}
                          title={col}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Outfit Components</h4>
                  <button
                    onClick={handleAddAllToCart}
                    className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                      addedAllToCart 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                    }`}
                  >
                    {addedAllToCart ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added all to bag!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" /> Add Entire Outfit to Bag
                      </>
                    )}
                  </button>
                </div>

                {result.items && result.items.map((item, idx) => {
                  const hasProduct = !!item.product;
                  const img = item.product?.image || item.product?.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';

                  return (
                    <div 
                      key={idx}
                      className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-gray-100 bg-gray-50/70 hover:bg-white hover:border-indigo-100 hover:shadow-sm transition duration-200"
                    >
                      {/* Thumbnail */}
                      <div className="w-20 h-20 rounded-xl bg-white border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
                        {hasProduct ? (
                          <img src={img} alt={item.product.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-3xl">{getItemCategoryEmoji(item.category)}</span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                            {item.category}
                          </span>
                          <span className="font-extrabold text-sm text-gray-900">
                            ₹{item.product?.price || item.price || 0}
                          </span>
                        </div>

                        <h5 className="font-bold text-gray-900 text-sm mt-0.5 truncate">
                          {hasProduct ? item.product.name : item.suggestion}
                        </h5>

                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {item.suggestion || item.product?.description}
                        </p>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 mt-3">
                          {hasProduct && (
                            <>
                              <Link 
                                to={`/products/${item.product._id}`}
                                className="text-xs font-semibold text-gray-700 hover:text-indigo-600 bg-white border border-gray-200 px-3 py-1 rounded-lg flex items-center gap-1 transition"
                              >
                                <Eye className="w-3 h-3" /> View Product
                              </Link>
                              <button
                                onClick={() => addToCart(item.product, 'M', 'Default', 1)}
                                className="text-xs font-semibold text-indigo-600 hover:text-white hover:bg-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg flex items-center gap-1 transition"
                              >
                                <ShoppingBag className="w-3 h-3" /> Add to Bag
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Tweak with AI Section */}
                <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                  <div>
                    <h5 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-pink-500" /> Tweak & Modify With AI
                    </h5>
                    
                    {/* Quick suggestion pills */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {quickModifications.map((q, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleModify(q)}
                          disabled={modifying}
                          className="px-2.5 py-1 bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 rounded-lg text-xs font-medium transition"
                        >
                          {q}
                        </button>
                      ))}
                    </div>

                    {/* Custom instruction input */}
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={modInstruction}
                        onChange={e => setModInstruction(e.target.value)}
                        placeholder="e.g. Change shoes to formal loafers, make top black..."
                        className="flex-1 px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                      <button
                        onClick={() => handleModify()}
                        disabled={modifying || !modInstruction.trim()}
                        className="px-4 py-2 bg-gray-900 hover:bg-indigo-600 text-white font-bold rounded-xl text-xs transition disabled:opacity-50 flex items-center gap-1"
                      >
                        {modifying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Update Look'}
                      </button>
                    </div>
                  </div>

                  {/* Save to Wardrobe */}
                  <div className="p-4 bg-purple-50/60 rounded-2xl border border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-left w-full sm:w-auto">
                      <h6 className="text-xs font-bold text-purple-950">Save To Your Wardrobe</h6>
                      <p className="text-[11px] text-purple-700">Revisit, share, or recreate this look anytime.</p>
                    </div>
                    {saveSuccess ? (
                      <span className="text-xs font-bold text-green-700 bg-green-100 px-4 py-2 rounded-xl flex items-center gap-1">
                        <Check className="w-4 h-4" /> Saved in Outfits!
                      </span>
                    ) : (
                      <div className="flex gap-2 w-full sm:w-auto">
                        <input 
                          type="text" 
                          value={outfitName}
                          onChange={e => setOutfitName(e.target.value)}
                          placeholder="Name this look"
                          className="px-3 py-1.5 text-xs rounded-xl border border-purple-200 bg-white focus:outline-none"
                        />
                        <button
                          onClick={handleSave}
                          className="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-sm transition whitespace-nowrap"
                        >
                          Save
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-3xl border border-dashed border-indigo-200 p-16 text-center flex flex-col items-center justify-center min-h-[480px]">
              <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-indigo-600 mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Design Your Outfit?</h3>
              <p className="text-xs text-gray-500 max-w-sm mb-6">
                Choose your gender, occasion, and style vibe on the left, then click <strong>Generate Complete Outfit</strong>.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default OutfitGeneratorPage;
