// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import MovieDetail from "./pages/MovieDetail";
// import Watchlist from "./pages/Watchlist";
// import Dashboard from "./pages/Dashboard";

// export default function App() {
//   const [dark, setDark] = useState(true);

//   return (
//     <div className={dark ? "dark" : ""}>
//       <BrowserRouter>
//         <Navbar toggle={() => setDark(!dark)} />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/movie/:id" element={<MovieDetail />} />
//           <Route path="/watchlist" element={<Watchlist />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import MovieDetail from "./pages/MovieDetail";
// import Watchlist from "./pages/Watchlist";
// import Dashboard from "./pages/Dashboard";

// export default function App() {
//   const [dark, setDark] = useState(true);

//   return (
//     <div
//       className={`${
//         dark ? "bg-black text-white" : "bg-white text-black"
//       } min-h-screen w-full`}
//     >
//       <BrowserRouter>
//         <Navbar toggle={() => setDark(!dark)} />

//         <div className="w-full min-h-screen">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/movie/:id" element={<MovieDetail />} />
//             <Route path="/watchlist" element={<Watchlist />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//           </Routes>
//         </div>
//       </BrowserRouter>
//     </div>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Watchlist from "./pages/Watchlist";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div
      className={`${
        dark ? "dark bg-black text-white" : "bg-gray-100 text-black"
      } min-h-screen w-full transition`}
    >
      <BrowserRouter>
        <Navbar toggle={() => setDark(!dark)} />

        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/watchlist" element={<Watchlist />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}
