import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const { user } = useAuth();

  const fetchFavorites = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      return;
    }
    try {
      const res = await api.get('/favorites');
      setFavorites(res.data.map(f => f.product?._id || f.productId));
    } catch (error) {
      console.error("Failed to fetch favorites", error);
    }
  }, [user]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const addFavorite = async (productId) => {
    try {
      await api.post('/favorites', { productId });
      setFavorites(prev => [...prev, productId]);
    } catch (error) {
      console.error("Failed to add favorite", error);
    }
  };

  const removeFavorite = async (productId) => {
    try {
      await api.delete(`/favorites/${productId}`);
      setFavorites(prev => prev.filter(id => id !== productId));
    } catch (error) {
      console.error("Failed to remove favorite", error);
    }
  };

  const isFavorited = (productId) => favorites.includes(productId);

  return (
    <FavoriteContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorited, fetchFavorites }}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoriteContext);
