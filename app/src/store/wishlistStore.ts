// src/store/wishlistStore.ts
import { create } from "zustand";
import type { Product } from "../data/products";

type WishlistState = {
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
};

export const useWishlistStore = create<WishlistState>((set) => ({
  wishlist: [],
  toggleWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.find((p) => p.id === product.id);
      if (exists) {
        return {
          wishlist: state.wishlist.filter((p) => p.id !== product.id),
        };
      }
      return {
        wishlist: [...state.wishlist, product],
      };
    }),
}));
