import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-900 text-white flex flex-col">
        <div className="p-4 border-b border-indigo-800 flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <span className="font-bold text-xl">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link to="/admin" className="block px-4 py-2 rounded text-indigo-100 hover:bg-indigo-800 hover:text-white">Dashboard</Link>
          <Link to="/admin/products" className="block px-4 py-2 rounded text-indigo-100 hover:bg-indigo-800 hover:text-white">Products</Link>
          <Link to="/admin/categories" className="block px-4 py-2 rounded text-indigo-100 hover:bg-indigo-800 hover:text-white">Categories</Link>
          <Link to="/admin/brands" className="block px-4 py-2 rounded text-indigo-100 hover:bg-indigo-800 hover:text-white">Brands</Link>
          <Link to="/admin/users" className="block px-4 py-2 rounded text-indigo-100 hover:bg-indigo-800 hover:text-white">Users</Link>
        </nav>
        <div className="p-4 border-t border-indigo-800">
          <Link to="/" className="block text-center px-4 py-2 bg-indigo-800 rounded hover:bg-indigo-700 text-sm font-medium">← Back to Store</Link>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50 p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
