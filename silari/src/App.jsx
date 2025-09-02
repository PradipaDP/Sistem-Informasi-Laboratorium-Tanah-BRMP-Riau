import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AjukanSampel from "./pages/AjukanSampel";
import Riwayat from "./pages/Riwayat";
import Pembayaran from "./pages/Pembayaran";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {isLoggedIn && <Sidebar onLogout={handleLogout} />}

      <div className="flex-1 p-6">
        <Routes>
          {/* Login */}
          <Route
            path="/login"
            element={
              isLoggedIn ? <Navigate to="/dashboard" /> : <Login setIsLoggedIn={setIsLoggedIn} />
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              isLoggedIn ? <Dashboard /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/ajukan-sampel"
            element={
              isLoggedIn ? <AjukanSampel /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/riwayat"
            element={isLoggedIn ? <Riwayat /> : <Navigate to="/login" />}
          />
          <Route
            path="/pembayaran"
            element={
              isLoggedIn ? <Pembayaran /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/profile"
            element={isLoggedIn ? <Profile /> : <Navigate to="/login" />}
          />

          {/* Default */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
