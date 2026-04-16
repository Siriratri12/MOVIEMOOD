// import { useEffect, useState } from "react";
// import { watchlistRef, getDocs } from "../firebase";
// import { deleteDoc, doc } from "firebase/firestore";
// import { motion } from "framer-motion";

// export default function Watchlist() {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 📥 fetch data
//   const fetchData = async () => {
//     setLoading(true);
//     const snapshot = await getDocs(watchlistRef);

//     const list = snapshot.docs.map((d) => ({
//       id: d.id,
//       ...d.data(),
//     }));

//     setMovies(list);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // 🗑️ delete
//   const remove = async (id) => {
//     await deleteDoc(doc(watchlistRef, id));
//     fetchData();
//   };

//   // ⚡ loading
//   if (loading) {
//     return (
//       <div className="p-6 grid grid-cols-2 md:grid-cols-5 gap-6">
//         {Array(8)
//           .fill(0)
//           .map((_, i) => (
//             <div
//               key={i}
//               className="h-72 bg-gray-800 animate-pulse rounded-xl"
//             ></div>
//           ))}
//       </div>
//     );
//   }

//   // ❌ empty
//   if (!movies.length) {
//     return (
//       <div className="p-10 text-center text-gray-400">
//         <h2 className="text-2xl mb-2">😢 No Watchlist</h2>
//         <p>Add some movies first</p>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 text-white">
//       <h1 className="text-3xl font-bold mb-6">❤️ My Watchlist</h1>

//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
//         {movies.map((m) => (
//           <motion.div
//             key={m.id}
//             whileHover={{ scale: 1.05 }}
//             className="bg-gray-900 rounded-xl overflow-hidden shadow-lg"
//           >
//             {/* 🎬 Poster */}
//             {m.poster ? (
//               <img
//                 src={`https://image.tmdb.org/t/p/w500${m.poster}`}
//                 className="w-full h-72 object-cover"
//               />
//             ) : (
//               <div className="h-72 flex items-center justify-center bg-gray-800">
//                 No Image
//               </div>
//             )}

//             {/* 📄 Info */}
//             <div className="p-3">
//               <h2 className="text-sm font-semibold line-clamp-2">{m.title}</h2>

//               {/* ⭐ rating */}
//               {m.rating && (
//                 <p className="text-yellow-400 text-xs">⭐ {m.rating}</p>
//               )}

//               {/* 🗑️ delete */}
//               <button
//                 onClick={() => remove(m.id)}
//                 className="mt-2 text-red-500 text-xs hover:underline"
//               >
//                 Remove
//               </button>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { watchlistRef, getDocs } from "../firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { motion } from "framer-motion";

export default function Watchlist() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const snapshot = await getDocs(watchlistRef);

    const list = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));

    setMovies(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const remove = async (id) => {
    await deleteDoc(doc(watchlistRef, id));
    fetchData();
  };

  // ⚡ Loading
  if (loading) {
    return (
      <div
        className="min-h-screen w-full p-8 grid grid-cols-2 md:grid-cols-5 gap-6
                      bg-gray-100 dark:bg-black transition"
      >
        {Array(8)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="h-80 rounded-2xl animate-pulse
                         bg-gray-300 dark:bg-gray-800"
            ></div>
          ))}
      </div>
    );
  }

  // ❌ Empty
  if (!movies.length) {
    return (
      <div
        className="min-h-screen w-full flex flex-col justify-center items-center
                      bg-gray-100 dark:bg-black
                      text-gray-600 dark:text-gray-400 transition"
      >
        <h2 className="text-3xl mb-2">🎬 No Watchlist</h2>
        <p>Add movies you love ❤️</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full px-8 py-6 transition">
      <h1 className="text-4xl font-bold mb-6">❤️ My Watchlist</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {movies.map((m) => (
          <motion.div
            key={m.id}
            whileHover={{ scale: 1.08 }}
            className="relative rounded-2xl overflow-hidden shadow-lg group"
          >
            <img
              src={
                m.poster
                  ? `https://image.tmdb.org/t/p/w500${m.poster}`
                  : "https://via.placeholder.com/300x450"
              }
              className="w-full h-80 object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

            <div className="absolute bottom-0 p-3">
              <h2 className="text-sm font-semibold text-white">{m.title}</h2>
            </div>

            <button
              onClick={() => remove(m.id)}
              className="absolute top-2 right-2 
                       bg-black/70 hover:bg-red-600 
                       p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              ❌
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
