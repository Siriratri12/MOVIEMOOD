import { create } from "zustand";

export const useMovieStore = create((set) => ({
  watchlist: [],
  addToWatchlist: (movie) =>
    set((state) => ({
      watchlist: [...state.watchlist, movie],
    })),
}));