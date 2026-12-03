import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SupportedCryptoId } from '../types/crypto';

interface FavoritesState {
  favorites: SupportedCryptoId[];
  toggleFavorite: (id: SupportedCryptoId) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favId) => favId !== id)
            : [...state.favorites, id],
        })),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);