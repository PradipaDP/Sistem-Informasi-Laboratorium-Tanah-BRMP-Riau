import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AjukanSampel from "./pages/AjukanSampel";
import Riwayat from "./pages/Riwayat";
import Pembayaran from "./pages/Pembayaran";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null); // null = not checked yet
  const [user, setUser] = useState(null);
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("authtoken");
    setIsLoggedIn(false);
    setUser(null);
  };

  // Fetch user profile when logged in
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("authtoken");
      if (!token) {
        setIsLoggedIn(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
          setIsLoggedIn(true);
        } else {
          handleLogout(); // token invalid
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        handleLogout();
      }
    };

    fetchProfile();
  }, [location.pathname]); // re-check whenever route changes

  if (isLoggedIn === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {isLoggedIn && <Sidebar user={user} onLogout={handleLogout} />}

      <div className="flex-1 p-6">
        <Routes>
          {/* Login */}
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login setIsLoggedIn={setIsLoggedIn} />
              )
            }
          />

          {/* Register */}
          <Route
            path="/register"
            element={
              isLoggedIn ? <Navigate to="/dashboard" replace /> : <Register />
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              isLoggedIn ? (
                <Dashboard user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/ajukan-sampel"
            element={
              isLoggedIn ? <AjukanSampel /> : <Navigate to="/login" replace />
            }
          />
          <Route
            path="/riwayat"
            element={
              isLoggedIn ? <Riwayat /> : <Navigate to="/login" replace />
            }
          />

          {/* FIX: Add the dynamic parameter route for payment */}
          <Route
            path="/pembayaran/:sampleId"
            element={
              isLoggedIn ? <Pembayaran /> : <Navigate to="/login" replace />
            }
          />

          {/* OPTIONAL: Keep the old route for backward compatibility or direct access */}
          <Route
            path="/pembayaran"
            element={
              isLoggedIn ? (
                <div className="p-6 text-center">
                  <h2 className="text-xl font-semibold text-gray-700 mb-4">
                    Halaman Pembayaran
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Silakan ajukan sampel terlebih dahulu untuk melanjutkan
                    pembayaran.
                  </p>
                  <button
                    onClick={() => (window.location.href = "/ajukan-sampel")}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                  >
                    Ajukan Sampel
                  </button>
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/profile"
            element={
              isLoggedIn ? (
                <Profile user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Default - redirect to dashboard if logged in, login if not */}
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Catch all other routes */}
          <Route
            path="*"
            element={
              isLoggedIn ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
