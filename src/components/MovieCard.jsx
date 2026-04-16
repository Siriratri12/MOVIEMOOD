// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function MovieCard({ movie }) {
//   return (
//     <Link to={`/movie/${movie.id}`}>
//       <motion.div whileHover={{ scale: 1.1 }} className="bg-gray-900 rounded-xl overflow-hidden">
//         {movie.poster_path && (
//           <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} />
//         )}
//         <div className="p-2">
//           <h2 className="text-sm">{movie.title}</h2>
//         </div>
//       </motion.div>
//     </Link>
//   );
// }

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <motion.div
        whileHover={{ scale: 1.08 }}
        className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
      >
        {/* 🎬 Poster */}
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/300x450"
          }
          className="w-full h-80 object-cover"
        />

        {/* 🌑 Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

        {/* 📄 Info */}
        <div className="absolute bottom-0 p-3">
          <h2 className="text-sm font-semibold text-white line-clamp-2">
            {movie.title}
          </h2>

          <p className="text-yellow-400 text-xs">⭐ {movie.vote_average}</p>
        </div>

        {/* 🎯 Hover effect (optional icon) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <div className="bg-black/60 p-3 rounded-full text-white text-xl">
            ▶
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
