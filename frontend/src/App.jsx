import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { CartProvider } from './context/CartContext';

// Layouts/Common
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import CartDrawer from './components/common/CartDrawer';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';

// Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import OutfitGeneratorPage from './pages/OutfitGeneratorPage';
import AIAssistantPage from './pages/AIAssistantPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Protected User Pages
import StyleProfilePage from './pages/StyleProfilePage';
import FavoritesPage from './pages/FavoritesPage';
import SavedOutfitsPage from './pages/SavedOutfitsPage';
import ProfilePage from './pages/ProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBrands from './pages/admin/AdminBrands';
import AdminUsers from './pages/admin/AdminUsers';

function App() {
  return (
    <AuthProvider>
      <FavoriteProvider>
        <CartProvider>
          <BrowserRouter>
            <CartDrawer />
            <Routes>
              {/* Admin Routes (Dedicated Admin Layout) */}
              <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminLayout /></ProtectedRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="brands" element={<AdminBrands />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>

              {/* Public & Customer Routes */}
              <Route
                path="*"
                element={
                  <div className="flex flex-col min-h-screen bg-white text-gray-900 selection:bg-indigo-500 selection:text-white">
                    <Navbar />
                    <main className="flex-grow">
                      <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/products/:id" element={<ProductDetailPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/outfit-generator" element={<OutfitGeneratorPage />} />
                        <Route path="/ai-assistant" element={<AIAssistantPage />} />

                        {/* Authenticated User Routes */}
                        <Route element={<ProtectedRoute />}>
                          <Route path="/style-profile" element={<StyleProfilePage />} />
                          <Route path="/favorites" element={<FavoritesPage />} />
                          <Route path="/saved-outfits" element={<SavedOutfitsPage />} />
                          <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                }
              />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </FavoriteProvider>
    </AuthProvider>
  );
}

export default App;
