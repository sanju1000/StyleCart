import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ text: '', type: '' });
    try {
      const data = { name, email };
      if (password) data.password = password;
      await updateProfile(data);
      setMsg({ text: 'Profile updated successfully!', type: 'success' });
      setPassword('');
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Update failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center">
            <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{user?.email}</p>
            <div className="text-xs text-gray-400 bg-gray-50 p-2 rounded">
              Member since {new Date(user?.createdAt || Date.now()).getFullYear()}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <Link to="/style-profile" className="block px-6 py-4 text-gray-700 hover:bg-gray-50 border-b border-gray-100 font-medium">👔 Edit Style Profile</Link>
            <Link to="/saved-outfits" className="block px-6 py-4 text-gray-700 hover:bg-gray-50 border-b border-gray-100 font-medium">👗 My Outfits</Link>
            <Link to="/favorites" className="block px-6 py-4 text-gray-700 hover:bg-gray-50 font-medium">❤️ My Favorites</Link>
          </div>
        </div>

        {/* Form Content */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
            
            {msg.text && (
              <div className={`p-4 mb-6 rounded-md text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {msg.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required
                  className="w-full border-gray-300 rounded-md p-2.5 border focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full border-gray-300 rounded-md p-2.5 border focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Change Password</h3>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password (leave blank to keep current)</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full border-gray-300 rounded-md p-2.5 border focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400" placeholder="••••••••" />
              </div>
              
              <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading}
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-indigo-700 disabled:opacity-50">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
