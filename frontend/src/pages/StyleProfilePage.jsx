import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const StyleProfilePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const [profile, setProfile] = useState({
    gender: '',
    ageRange: '',
    size: '',
    bodyType: '',
    preferredStyles: [],
    favoriteColors: [],
    avoidColors: [],
    budget: '',
    occasions: []
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/style-profile');
        if (res.data) {
          setProfile(res.data);
        }
      } catch (error) {
        console.log("No existing profile found");
      } finally {
        setInitialLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const toggleArrayItem = (field, item) => {
    setProfile(prev => {
      const arr = prev[field] || [];
      if (arr.includes(item)) {
        return { ...prev, [field]: arr.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...arr, item] };
      }
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.post('/style-profile', profile);
      navigate('/outfit-generator');
    } catch (error) {
      console.error(error);
      alert("Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white shadow rounded-lg p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Build Your Style Profile</h1>
        <p className="text-gray-500 mb-8">Help our AI understand your taste for better recommendations.</p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${(step / 5) * 100}%` }}></div>
        </div>

        {/* Step 1: Basics */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">1. The Basics</h2>
            <div>
              <label className="block text-sm font-medium mb-2">Gender</label>
              <div className="flex gap-4">
                {['Men', 'Women', 'Unisex'].map(g => (
                  <button key={g} onClick={() => handleChange('gender', g)}
                    className={`px-4 py-2 border rounded-md ${profile.gender === g ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Age Range</label>
              <select value={profile.ageRange} onChange={e => handleChange('ageRange', e.target.value)}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 border">
                <option value="">Select...</option>
                <option value="13-18">13-18</option>
                <option value="18-25">18-25</option>
                <option value="25-35">25-35</option>
                <option value="35-50">35-50</option>
                <option value="50+">50+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Typical Size</label>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(s => (
                  <button key={s} onClick={() => handleChange('size', s)}
                    className={`px-4 py-2 border rounded-md ${profile.size === s ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Styles */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">2. Preferred Styles (Select multiple)</h2>
            <div className="flex flex-wrap gap-3">
              {['Casual', 'Formal', 'Streetwear', 'Minimal', 'Smart Casual', 'Party', 'Traditional', 'Sporty'].map(style => (
                <button key={style} onClick={() => toggleArrayItem('preferredStyles', style)}
                  className={`px-4 py-2 border rounded-full ${profile.preferredStyles?.includes(style) ? 'bg-indigo-100 text-indigo-700 border-indigo-300' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {style}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Colors */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">3. Color Preferences</h2>
            <div>
              <label className="block text-sm font-medium mb-2">Favorite Colors</label>
              <div className="flex flex-wrap gap-2">
                {['Black', 'White', 'Blue', 'Red', 'Green', 'Yellow', 'Pink', 'Brown', 'Navy', 'Grey'].map(c => (
                   <button key={c} onClick={() => toggleArrayItem('favoriteColors', c)}
                   className={`px-4 py-1 border rounded-md text-sm ${profile.favoriteColors?.includes(c) ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                   {c}
                 </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 mt-4">Colors to Avoid</label>
              <div className="flex flex-wrap gap-2">
                {['Black', 'White', 'Blue', 'Red', 'Green', 'Yellow', 'Pink', 'Brown', 'Navy', 'Grey'].map(c => (
                   <button key={c} onClick={() => toggleArrayItem('avoidColors', c)}
                   className={`px-4 py-1 border rounded-md text-sm ${profile.avoidColors?.includes(c) ? 'bg-red-600 text-white border-red-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                   {c}
                 </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Budget */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">4. Typical Budget (per outfit)</h2>
            <div className="space-y-3">
              {['₹500-₹1000', '₹1000-₹2500', '₹2500-₹5000', '₹5000+'].map(b => (
                <label key={b} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="budget" value={b} 
                    checked={profile.budget === b}
                    onChange={() => handleChange('budget', b)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Occasions */}
        {step === 5 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">5. Frequent Occasions</h2>
            <div className="flex flex-wrap gap-3">
              {['College', 'Office', 'Party', 'Wedding', 'Date', 'Casual outing', 'Travel', 'Gym'].map(occ => (
                <button key={occ} onClick={() => toggleArrayItem('occasions', occ)}
                  className={`px-4 py-2 border rounded-full ${profile.occasions?.includes(occ) ? 'bg-indigo-100 text-indigo-700 border-indigo-300' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {occ}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-10 flex justify-between">
          {step > 1 ? (
            <button onClick={() => setStep(s => s - 1)} className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              Back
            </button>
          ) : <div></div>}

          {step < 5 ? (
            <button onClick={() => setStep(s => s + 1)} className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              Next
            </button>
          ) : (
            <button onClick={handleSave} disabled={loading} className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default StyleProfilePage;
