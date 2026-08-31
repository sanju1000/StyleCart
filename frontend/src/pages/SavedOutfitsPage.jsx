import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { 
  Layers, 
  Trash2, 
  Sparkles, 
  ShoppingBag, 
  ArrowRight, 
  Eye, 
  Calendar 
} from 'lucide-react';

const SavedOutfitsPage = () => {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchOutfits = async () => {
      try {
        const res = await api.get('/outfits');
        setOutfits(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOutfits();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Remove this saved outfit from your wardrobe?')) {
      try {
        await api.delete(`/outfits/${id}`);
        setOutfits(outfits.filter(o => o._id !== id));
      } catch (err) {
        alert("Failed to delete outfit.");
      }
    }
  };

  const getItemList = (outfit) => {
    if (outfit.items && outfit.items.length > 0) return outfit.items;
    if (outfit.recommendation?.items && outfit.recommendation.items.length > 0) return outfit.recommendation.items;
    if (outfit.products && outfit.products.length > 0) {
      return outfit.products.map(p => ({
        category: p.category?.name || 'Item',
        suggestion: p.name,
        price: p.price,
        product: p
      }));
    }
    return [];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">My Saved Wardrobe</h1>
            <p className="text-xs text-gray-500">{outfits.length} saved AI outfits</p>
          </div>
        </div>

        <Link 
          to="/outfit-generator" 
          className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-200 transition flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" /> Create New Look
        </Link>
      </div>

      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center">
          <LoadingSpinner />
          <p className="text-xs font-semibold text-gray-400 mt-4">Loading saved wardrobe...</p>
        </div>
      ) : outfits.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center max-w-lg mx-auto shadow-sm">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No saved outfits yet</h3>
          <p className="text-xs text-gray-500 mb-6">
            Use the AI Outfit Generator to curate fashion sets and save your favorites here.
          </p>
          <Link 
            to="/outfit-generator" 
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Generate First Outfit
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outfits.map(outfit => {
            const items = getItemList(outfit);
            const total = outfit.budget || outfit.totalPrice || outfit.recommendation?.totalPrice || items.reduce((s, i) => s + (i.product?.price || i.price || 0), 0);

            return (
              <div 
                key={outfit._id} 
                className="bg-white rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-indigo-50/40 to-purple-50/40">
                    <div className="flex justify-between items-start">
                      <h3 className="font-extrabold text-base text-gray-900 truncate">{outfit.name || 'AI Styled Outfit'}</h3>
                      <button 
                        onClick={() => handleDelete(outfit._id)}
                        className="text-gray-300 hover:text-red-500 p-1 transition"
                        title="Delete Outfit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {outfit.occasion && (
                        <span className="bg-white/80 border border-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                          {outfit.occasion}
                        </span>
                      )}
                      {outfit.style && (
                        <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                          {outfit.style}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Item preview list */}
                  <div className="p-5 space-y-3">
                    {items.slice(0, 3).map((item, idx) => {
                      const img = item.product?.image || item.product?.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
                      return (
                        <div key={idx} className="flex items-center gap-3 p-2 rounded-xl bg-gray-50/70 border border-gray-100">
                          {item.product ? (
                            <img src={img} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover bg-white" />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center text-lg">
                              👕
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold text-indigo-600 uppercase block">{item.category || 'Piece'}</span>
                            <p className="text-xs font-bold text-gray-900 truncate">{item.product?.name || item.suggestion}</p>
                            <span className="text-[11px] font-semibold text-gray-700">₹{item.product?.price || item.price || 0}</span>
                          </div>
                        </div>
                      );
                    })}

                    {items.length > 3 && (
                      <p className="text-[11px] text-gray-400 text-center italic pt-1">
                        + {items.length - 3} more accessories & pieces
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer with total & actions */}
                <div className="p-5 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">Total Look</span>
                    <span className="font-extrabold text-base text-gray-900">₹{total}</span>
                  </div>

                  <Link 
                    to="/outfit-generator"
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                  >
                    Open in Stylist <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedOutfitsPage;
