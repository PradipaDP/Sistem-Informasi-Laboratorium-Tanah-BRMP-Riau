import { Link, useLocation } from "react-router-dom";
import { Leaf } from "lucide-react"; // pakai ikon daun biar nyambung sama tema tanah

function Sidebar() {
  const location = useLocation();

  const menus = [
    { name: "Dashboard", path: "/" },
    { name: "Ajukan Sampel", path: "/ajukan-sampel" },
    { name: "Riwayat", path: "/riwayat" },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-green-700 to-amber-900 text-white shadow-xl flex flex-col">
      {/* Logo + Title */}
      <div className="flex items-center justify-center gap-2 text-2xl font-bold py-6 border-b border-green-600">
        <Leaf size={28} className="text-green-300" />
        <span>SILARI</span>
      </div>

      {/* Menu */}
      <ul className="flex-1 p-4">
        {menus.map((menu, i) => (
          <li key={i} className="mb-2">
            <Link
              to={menu.path}
              className={`block px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                location.pathname === menu.path
                  ? "bg-green-600 text-white shadow-md"
                  : "hover:bg-green-500/30 hover:text-green-100"
              }`}
            >
              {menu.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Footer (opsional, bisa tambahin info versi / logout nanti) */}
      <div className="p-4 text-sm text-center text-green-200 border-t border-green-600">
        © 2025 SILARI
      </div>
    </div>
  );
}

export default Sidebar;
