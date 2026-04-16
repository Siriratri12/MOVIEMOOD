import { Link, useLocation } from "react-router-dom";

export default function Navbar({ toggle }) {
  const location = useLocation();

  const menu = [
    { name: "Home", path: "/" },
    { name: "Watchlist", path: "/watchlist" },
  ];

  return (
    <div className="flex items-center justify-between px-8 py-4 bg-black text-white shadow-md sticky top-0 z-50">
      
      {/* 🔴 Logo */}
      <h1 className="text-2xl font-bold text-red-600 tracking-widest">
        MOVIEMOOD
      </h1>

      {/* 🎬 Menu */}
      <div className="flex items-center gap-6">
        {menu.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`relative transition ${
                active
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.name}

              {/* underline animation */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-red-600 transition-all ${
                  active ? "w-full" : "w-0"
                }`}
              ></span>
            </Link>
          );
        })}

        {/* 🌙 Dark Mode */}
        <button
          onClick={toggle}
          className="ml-4 bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-full transition"
        >
          🌙
        </button>
      </div>
    </div>
  );
}