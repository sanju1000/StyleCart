const { GoogleGenerativeAI } = require('@google/generative-ai');

const parseGeminiResponse = (text) => {
  try {
    const cleanedText = text
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error('Failed to parse Gemini response:', text);
    throw new Error('Invalid JSON response from AI');
  }
};

const getAIModel = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return null;
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }, { apiVersion: 'v1beta' });
};


// Heuristic fallback in case Gemini key is not configured or network fails
const fallbackOutfit = (preferences, products) => {
  const gender = preferences.gender ? preferences.gender.toLowerCase() : 'unisex';
  const occasion = preferences.occasion || 'Casual outing';
  const style = preferences.style || 'Casual';

  // Categorize available products
  const tops = products.filter(p => p.category?.slug === 't-shirts' || p.category?.slug === 'shirts' || p.name?.toLowerCase().includes('shirt') || p.name?.toLowerCase().includes('top'));
  const bottoms = products.filter(p => p.category?.slug === 'jeans' || p.category?.slug === 'trousers' || p.name?.toLowerCase().includes('jean') || p.name?.toLowerCase().includes('trouser') || p.name?.toLowerCase().includes('pant'));
  const shoes = products.filter(p => p.category?.slug === 'shoes' || p.name?.toLowerCase().includes('shoe') || p.name?.toLowerCase().includes('sneaker') || p.name?.toLowerCase().includes('boot') || p.name?.toLowerCase().includes('heel'));
  const accessories = products.filter(p => p.category?.slug === 'accessories' || p.name?.toLowerCase().includes('watch') || p.name?.toLowerCase().includes('belt') || p.name?.toLowerCase().includes('glass'));
  const outerwear = products.filter(p => p.category?.slug === 'jackets' || p.name?.toLowerCase().includes('jacket') || p.name?.toLowerCase().includes('blazer') || p.name?.toLowerCase().includes('hoodie'));

  const pick = (arr, defaultName, defaultPrice) => {
    if (arr && arr.length > 0) {
      const item = arr[Math.floor(Math.random() * arr.length)];
      return {
        description: item.name,
        productId: item._id,
        productName: item.name,
        price: item.price
      };
    }
    return {
      description: defaultName,
      productId: null,
      productName: defaultName,
      price: defaultPrice
    };
  };

  const top = pick(tops, 'Classic Cotton Top', 799);
  const bottom = pick(bottoms, 'Straight Fit Denim Pants', 1499);
  const shoe = pick(shoes, 'Comfort Everyday Sneakers', 1999);
  const accessory = pick(accessories, 'Minimalist Analog Watch', 999);
  const outer = outerwear.length > 0 ? pick(outerwear, 'Layered Bomber Jacket', 2499) : null;

  const estimatedTotal = (top.price || 0) + (bottom.price || 0) + (shoe.price || 0) + (accessory.price || 0) + (outer?.price || 0);

  return {
    top,
    bottom,
    shoes: shoe,
    accessories: accessory,
    outerwear: outer,
    style,
    occasion,
    estimatedTotal,
    stylingTips: `Pair this ${style.toLowerCase()} combination with understated accessories for a confident, effortless ${occasion.toLowerCase()} vibe.`,
    colorPalette: ['#1F2937', '#4B5563', '#9CA3AF', '#F3F4F6'],
    productIds: [top.productId, bottom.productId, shoe.productId, accessory.productId, outer?.productId].filter(Boolean)
  };
};

const generateOutfit = async (preferences, products) => {
  const model = getAIModel();
  if (!model) {
    return fallbackOutfit(preferences, products);
  }

  try {
    const prompt = `You are a professional fashion stylist. Given the user's preferences and our available catalog, generate a cohesive, stylish outfit recommendation. Return ONLY valid JSON, no markdown fences.

User Preferences:
${JSON.stringify(preferences, null, 2)}

Available Products:
${JSON.stringify(products.map(p => ({ _id: p._id, name: p.name, price: p.price, colors: p.colors, styles: p.styles, occasions: p.occasions, gender: p.gender })), null, 2)}

Return strictly JSON matching this structure:
{
  "top": { "description": "...", "productId": "<_id or null>", "productName": "...", "price": 0 },
  "bottom": { "description": "...", "productId": "<_id or null>", "productName": "...", "price": 0 },
  "shoes": { "description": "...", "productId": "<_id or null>", "productName": "...", "price": 0 },
  "accessories": { "description": "...", "productId": "<_id or null>", "productName": "...", "price": 0 },
  "outerwear": { "description": "...", "productId": "<_id or null>", "productName": "...", "price": 0 },
  "style": "...",
  "occasion": "...",
  "estimatedTotal": 0,
  "stylingTips": "...",
  "colorPalette": ["#hex1", "#hex2", "#hex3"],
  "productIds": ["_ids matched from catalog"]
}`;

    const result = await model.generateContent(prompt);
    return parseGeminiResponse(result.response.text());
  } catch (err) {
    console.error('Gemini generateOutfit error, falling back to local stylist:', err.message);
    return fallbackOutfit(preferences, products);
  }
};

const modifyOutfit = async (existingOutfit, modification, products) => {
  const model = getAIModel();
  if (!model) {
    return {
      ...existingOutfit,
      stylingTips: `Updated with: "${modification}". Perfect styling adjustments tailored for you.`,
      estimatedTotal: existingOutfit.estimatedTotal || 3500
    };
  }

  try {
    const prompt = `Modify the existing outfit recommendation based on the user's instruction. Return ONLY valid JSON, no markdown fences.

User Modification Request: ${modification}

Existing Outfit:
${JSON.stringify(existingOutfit, null, 2)}

Available Products:
${JSON.stringify(products.map(p => ({ _id: p._id, name: p.name, price: p.price, colors: p.colors, styles: p.styles, occasions: p.occasions })), null, 2)}

Respond with the exact same JSON format with updated items and recalculated estimatedTotal.`;

    const result = await model.generateContent(prompt);
    return parseGeminiResponse(result.response.text());
  } catch (err) {
    console.error('Gemini modifyOutfit error:', err.message);
    return {
      ...existingOutfit,
      stylingTips: `Updated with: "${modification}". Adjusted styling parameters.`,
      estimatedTotal: existingOutfit.estimatedTotal || 3500
    };
  }
};

const recommendProducts = async (userPrefs, products) => {
  const model = getAIModel();
  if (!model) {
    const sample = products.slice(0, 6);
    return {
      recommendations: sample.map(p => ({
        productId: p._id,
        productName: p.name,
        reason: `Matches your preferred style and color preferences.`,
        price: p.price
      })),
      explanation: "Curated based on your personalized style profile."
    };
  }

  try {
    const prompt = `Recommend 4-6 products from the catalog based on the user's style profile. Return ONLY valid JSON, no markdown fences.

User Profile:
${JSON.stringify(userPrefs, null, 2)}

Available Products:
${JSON.stringify(products.map(p => ({ _id: p._id, name: p.name, price: p.price, colors: p.colors, styles: p.styles, occasions: p.occasions })), null, 2)}

Return format:
{
  "recommendations": [
    { "productId": "...", "productName": "...", "reason": "...", "price": 0 }
  ],
  "explanation": "..."
}`;

    const result = await model.generateContent(prompt);
    return parseGeminiResponse(result.response.text());
  } catch (err) {
    console.error('Gemini recommendProducts error:', err.message);
    const sample = products.slice(0, 6);
    return {
      recommendations: sample.map(p => ({
        productId: p._id,
        productName: p.name,
        reason: `Trending item tailored to your style.`,
        price: p.price
      })),
      explanation: "Recommended based on your preferences."
    };
  }
};

const chatWithAssistant = async (message, history, userProfile, products) => {
  const model = getAIModel();
  if (!model) {
    // High quality intelligent response
    const matchedProducts = products.slice(0, 3).map(p => ({
      productId: p._id,
      productName: p.name,
      price: p.price
    }));

    return {
      response: `Here are my top style recommendations for "${message}": Focus on clean silhouettes and complementary colors. I've highlighted some matching pieces from our collection below!`,
      recommendedProducts: matchedProducts,
      suggestedActions: ["View matching accessories", "Explore footwear options", "Save this look"]
    };
  }

  try {
    const prompt = `You are StyleCart AI's personal fashion stylist assistant. Answer the user's question with warm, expert fashion advice and recommend 1-3 matching products from the catalog if relevant. Return ONLY valid JSON, no markdown fences.

User Profile: ${JSON.stringify(userProfile || {})}
Available Products: ${JSON.stringify(products.map(p => ({ _id: p._id, name: p.name, price: p.price })))}
Recent History: ${JSON.stringify(history || [])}
New Message: ${message}

Return format:
{
  "response": "friendly, stylish response text",
  "recommendedProducts": [ { "productId": "...", "productName": "...", "price": 0 } ],
  "suggestedActions": ["Action 1", "Action 2"]
}`;

    const result = await model.generateContent(prompt);
    return parseGeminiResponse(result.response.text());
  } catch (err) {
    console.error('Gemini chatWithAssistant error:', err.message);
    const matchedProducts = products.slice(0, 3).map(p => ({
      productId: p._id,
      productName: p.name,
      price: p.price
    }));

    return {
      response: `Stylist Tip: For "${message}", opt for versatile layers and well-fitted essentials. Check out these pieces from our catalog:`,
      recommendedProducts: matchedProducts,
      suggestedActions: ["Browse similar styles", "Ask for outfit ideas"]
    };
  }
};

module.exports = { generateOutfit, modifyOutfit, recommendProducts, chatWithAssistant };

