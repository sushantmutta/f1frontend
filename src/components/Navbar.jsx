import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Upload", path: "/upload", icon: "📤" },
    { name: "Session", path: "/session", icon: "⏱️" },
    { name: "Driver", path: "/driver", icon: "🏎️" },
    { name: "QA", path: "/qa", icon: "💬" },
    { name: "Strategy", path: "/strategy", icon: "🧠" },
    { name: "Chart", path: "/chart", icon: "📊" },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-64 bg-ferrariBlack/95 border-r border-ferrariRed/20 flex flex-col p-6 z-50">
      <h1 className="text-3xl font-extrabold tracking-widest text-ferrariRed mb-10 text-center drop-shadow-lg">
        SCUDERIA <br /> <span className="text-white text-xl">AI</span>
      </h1>

      <div className="flex flex-col space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-4 p-3 rounded-lg transition-all duration-300 font-bold tracking-wide ${location.pathname === item.path
                ? "bg-ferrariRed text-white shadow-neon"
                : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        F1 Telemetry v1.0
      </div>
    </nav>
  );
}
