"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Prompt } from '@/lib/types';

const FAVORITES_KEY = 'muse-spark-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Prompt[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage", error);
    }
    setIsLoaded(true);
  }, []);

  const saveFavorites = useCallback((newFavorites: Prompt[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage", error);
    }
  }, []);

  const addFavorite = useCallback((prompt: Prompt) => {
    saveFavorites([...favorites, prompt]);
  }, [favorites, saveFavorites]);

  const removeFavorite = useCallback((promptId: string) => {
    saveFavorites(favorites.filter(p => p.id !== promptId));
  }, [favorites, saveFavorites]);

  const isFavorite = useCallback((promptId: string) => {
    return favorites.some(p => p.id === promptId);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, isFavorite, isLoaded };
}
