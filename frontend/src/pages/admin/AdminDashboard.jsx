import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, categories: 0, brands: 0, users: 0 });
  const [recentProducts, setRecentProducts] = useState([]);
  
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [pRes, cRes, bRes, uRes] = await Promise.all([
          api.get('/products?limit=5'),
          api.get('/categories'),
          api.get('/brands'),
          api.get('/users') // assuming this endpoint exists and admin can hit it
        ]);
        setStats({
          products: pRes.data.total || 0,
          categories: cRes.data.length || 0,
          brands: bRes.data.length || 0,
          users: uRes.data.length || 0
        });
        setRecentProducts(pRes.data.products);
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-indigo-500">
          <p className="text-sm text-gray-500 uppercase font-semibold mb-1">Total Products</p>
          <p className="text-3xl font-bold text-gray-900">{stats.products}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-pink-500">
          <p className="text-sm text-gray-500 uppercase font-semibold mb-1">Categories</p>
          <p className="text-3xl font-bold text-gray-900">{stats.categories}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <p className="text-sm text-gray-500 uppercase font-semibold mb-1">Brands</p>
          <p className="text-3xl font-bold text-gray-900">{stats.brands}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500 uppercase font-semibold mb-1">Users</p>
          <p className="text-3xl font-bold text-gray-900">{stats.users}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Recently Added Products</h2>
          <Link to="/admin/products" className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">View All</Link>
        </div>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recentProducts.map(product => (
              <tr key={product._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <img className="h-10 w-10 rounded object-cover" src={product.imageUrl} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500">{product.brand?.name || product.brand}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{product.price}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
