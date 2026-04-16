import { useEffect, useState } from "react";
import {
  fetchTrending,
  searchMovies,
  fetchGenres,
  fetchByGenre,
} from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import Skeleton from "../components/Skeleton";
import { motion } from "framer-motion";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genres, setGenres] = useState([]);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    fetchTrending().then((d) => setMovies(d.results || []));
    fetchGenres().then((d) => setGenres(d.genres || []));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const d = await searchMovies(query);
    setMovies(d.results || []);
  };

  // ⚡ Skeleton Loading
  if (!movies.length) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 p-6">
        {Array(10)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} />
          ))}
      </div>
    );
  }

  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* 🔥 Title */}
      <h1 className="text-3xl font-bold mb-6">
        🔥 Trending Movies
      </h1>

      {/* 🎯 Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">

        {/* 🔍 Search */}
        <form
          onSubmit={handleSearch}
          className="flex items-center bg-gray-800 hover:bg-gray-700 transition rounded-full px-4 py-2 w-full md:w-1/3"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 Search movies..."
            className="bg-transparent outline-none text-white w-full"
          />
        </form>

        {/* ⭐ Rating */}
        <select
          onChange={(e) => setRating(e.target.value)}
          className="bg-gray-800 text-white px-4 py-2 rounded-full focus:ring-2 focus:ring-red-500"
        >
          <option value="0">⭐ All Ratings</option>
          <option value="7">⭐ 7+</option>
          <option value="8">⭐ 8+</option>
          <option value="9">⭐ 9+</option>
        </select>

        {/* 🎭 Genre */}
        <select
          onChange={(e) =>
            fetchByGenre(e.target.value).then((d) =>
              setMovies(d.results || [])
            )
          }
          className="bg-gray-800 text-white px-4 py-2 rounded-full focus:ring-2 focus:ring-red-500"
        >
          <option value="">🎭 All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {/* 🎬 Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {movies
          .filter((m) => m.vote_average >= rating)
          .map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
      </div>
    </motion.div>
  );
}