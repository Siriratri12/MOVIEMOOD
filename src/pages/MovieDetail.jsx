import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetail, fetchTrailer } from "../api/tmdb";
import { addDoc, watchlistRef } from "../firebase";
import { motion } from "framer-motion";

export default function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [saving, setSaving] = useState(false);

  // 🎬 fetch data
  useEffect(() => {
    fetchMovieDetail(id).then(setMovie);

    fetchTrailer(id).then((d) => {
      const t = d.results?.find((v) => v.type === "Trailer");
      setTrailer(t);
    });
  }, [id]);

  // 🧠 loading state
  if (!movie)
    return (
      <div className="p-6 text-white animate-pulse">
        Loading movie...
      </div>
    );

  // ❤️ save function (แก้แล้ว)
  const save = async () => {
    console.log("CLICK SAVE:", movie);

    setSaving(true);

    try {
      await addDoc(watchlistRef, {
        title: movie.title,
        poster: movie.poster_path,
        rating: movie.vote_average,
        createdAt: new Date(),
      });

      console.log("✅ SAVED");
      alert("✅ Saved to Watchlist!");
    } catch (err) {
      console.error("❌ ERROR:", err);
      alert("❌ Save failed");
    }

    setSaving(false);
  };

  return (
    <div className="text-white">
      {/* 🎬 Hero */}
      <div
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* content */}
        <div className="relative z-10 flex items-end h-full p-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-6"
          >
            {/* 🎬 Poster */}
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="w-48 rounded-xl shadow-lg"
                alt={movie.title}
              />
            )}

            {/* 📄 Info */}
            <div>
              <h1 className="text-4xl font-bold mb-2">
                {movie.title}
              </h1>

              <p className="text-yellow-400 mb-2">
                ⭐ {movie.vote_average}
              </p>

              <p className="max-w-xl text-gray-300">
                {movie.overview}
              </p>

              {/* ❤️ Save Button */}
              <button
                onClick={save}
                disabled={saving}
                className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition disabled:opacity-50"
              >
                {saving ? "Saving..." : "❤️ Save to Watchlist"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 🎬 Trailer */}
      {trailer && (
        <div className="p-6">
          <h2 className="text-xl mb-4">🎬 Trailer</h2>

          <div className="aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              allowFullScreen
              title="trailer"
            />
          </div>
        </div>
      )}
    </div>
  );
}