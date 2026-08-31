import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  ShoppingBag, 
  Eye, 
  ArrowRight, 
  RefreshCw 
} from 'lucide-react';

const AIAssistantPage = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const messagesEndRef = useRef(null);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: `Hello ${user?.name ? user.name.split(' ')[0] : 'there'}! ✨ I'm your StyleCart AI Stylist powered by Gemini. Ask me for outfit recommendations, color combinations, event dressing advice, or fashion styling tips!`,
      products: [],
      suggestedActions: [
        'Suggest a college outfit under ₹2,000',
        'What should I wear for a date night?',
        'Which sneakers go with black slim jeans?',
        'Office formal look for men'
      ]
    }
  ]);

  const quickPrompts = [
    '👗 Outfit for a dinner date',
    '💼 Smart casual office look',
    '🎓 Minimal college streetwear',
    '👟 Shoes to match white t-shirt & jeans',
    '💸 Budget outfit under ₹2,500'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMessage = { role: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Build history
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const res = await api.post('/ai/chat', {
        message: query,
        history
      });

      const data = res.data;
      const modelMessage = {
        role: 'model',
        text: data.response || "Here are some great fashion tips based on your request!",
        products: data.products || [],
        suggestedActions: data.suggestedActions || []
      };

      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: "Stylist Tip: For that look, combine a well-fitted neutral top with straight-leg denim and clean sneakers for an effortless contemporary aesthetic!",
          products: [],
          suggestedActions: ['Try another style', 'Browse catalog']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-[calc(100vh-5rem)]">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 rounded-3xl p-6 text-white mb-4 shadow-md flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
            <Sparkles className="w-6 h-6 text-pink-400" />
          </div>
          <div>
            <h1 className="text-xl font-black flex items-center gap-2">
              StyleCart AI Stylist <span className="bg-pink-500/80 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Gemini</span>
            </h1>
            <p className="text-xs text-indigo-200">Your 24/7 personal fashion advisor & catalog matcher</p>
          </div>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 overflow-y-auto bg-gray-50/70 rounded-3xl border border-gray-200 p-4 sm:p-6 space-y-4 shadow-inner">
        {messages.map((msg, index) => {
          const isUser = msg.role === 'user';
          return (
            <div key={index} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
              
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] space-y-3 ${isUser ? 'items-end' : 'items-start'}`}>
                
                {/* Text Bubble */}
                <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                  isUser 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Inline Recommended Products */}
                {msg.products && msg.products.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {msg.products.map(product => {
                      const img = product.image || product.imageUrl || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400';
                      return (
                        <div key={product._id} className="flex gap-2.5 p-2.5 bg-white rounded-xl border border-indigo-100 shadow-sm hover:border-indigo-300 transition">
                          <img src={img} alt={product.name} className="w-16 h-16 object-cover rounded-lg bg-gray-50" />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <p className="text-[10px] font-bold text-indigo-600 truncate">{product.brand?.name || product.brand || 'StyleCart'}</p>
                              <h5 className="text-xs font-bold text-gray-900 truncate">{product.name}</h5>
                              <p className="text-xs font-extrabold text-gray-900">₹{product.price}</p>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1">
                              <Link 
                                to={`/products/${product._id}`}
                                className="text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded flex items-center gap-1"
                              >
                                <Eye className="w-3 h-3" /> View
                              </Link>
                              <button 
                                onClick={() => addToCart(product, 'M', 'Default', 1)}
                                className="text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-2 py-0.5 rounded flex items-center gap-1"
                              >
                                <ShoppingBag className="w-3 h-3" /> Add
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Suggested Action Pills */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedActions.map((action, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => handleSend(action)}
                        className="px-2.5 py-1 bg-white hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 border border-gray-200 rounded-full text-[11px] font-medium transition shadow-xs"
                      >
                        {action} &rarr;
                      </button>
                    ))}
                  </div>
                )}

              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}

            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2 text-xs text-gray-500 font-medium">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
              Stylist is thinking...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-3 flex-shrink-0 space-y-2">
        {/* Quick prompt suggestions strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp.replace(/^[^\w]+/, ''))}
              className="whitespace-nowrap px-3 py-1 bg-white hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 rounded-full text-xs font-semibold text-gray-600 transition"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Text Input Box */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2 bg-white p-2 rounded-2xl border border-gray-200 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask your stylist anything (e.g. What should I wear with a white linen shirt?)..."
            className="flex-1 px-3 py-2 text-xs sm:text-sm text-gray-800 bg-transparent focus:outline-none"
          />
          <button 
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm disabled:opacity-50 transition flex items-center gap-1.5 shadow-md shadow-indigo-100"
          >
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>

    </div>
  );
};

export default AIAssistantPage;
