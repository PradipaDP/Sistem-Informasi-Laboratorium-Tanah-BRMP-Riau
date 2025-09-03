import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({
    totalPengajuan: 0,
    menungguVerifikasi: 0,
    hasilUjiTersedia: 0,
  });
  const [recent, setRecent] = useState([]);
  const [progress, setProgress] = useState({
    sample_id: null,
    status: null,
    progress: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, recentRes, progressRes] = await Promise.all([
          fetch("http://localhost:3000/api/dashboard/stats", { headers }),
          fetch("http://localhost:3000/api/dashboard/recent", { headers }),
          fetch("http://localhost:3000/api/dashboard/latest-progress", {
            headers,
          }),
        ]);
        

        const statsData = await statsRes.json();
        const recentData = await recentRes.json();
        const progressData = await progressRes.json();

        setStats(statsData);
        setRecent(recentData);
        setProgress(progressData);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <p className="text-center mt-10 text-gray-500">Loading dashboard...</p>
    );
  }

  return (
    <div>
      {/* Header Atas dengan Profil */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1 text-green-800">
            Selamat Datang 👋
          </h1>
          <p className="text-gray-600">
            Berikut ringkasan aktivitas pengajuan sampel tanah Anda.
          </p>
        </div>
        <Link
          to="/profile"
          className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow hover:bg-green-50 transition"
        >
          <img
            src="https://ui-avatars.com/api/?name=User&background=34d399&color=fff"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
          <span className="text-green-700 font-medium">Profil</span>
        </Link>
      </div>

      {/* Statistik Ringkas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-amber-700 text-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold">Total Pengajuan</h2>
          <p className="text-3xl font-bold mt-2">{stats.totalPengajuan}</p>
        </div>
        <div className="bg-amber-600 text-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold">Menunggu Verifikasi</h2>
          <p className="text-3xl font-bold mt-2">{stats.menungguVerifikasi}</p>
        </div>
        <div className="bg-green-700 text-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold">Hasil Uji Tersedia</h2>
          <p className="text-3xl font-bold mt-2">{stats.hasilUjiTersedia}</p>
        </div>
      </div>

      {/* Progress Pengajuan Terakhir */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-green-800">
          Status Pengajuan Terakhir
        </h2>
        {progress.sample_id ? (
          <div className="flex items-center">
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-600 h-4 rounded-full"
                  style={{ width: `${progress.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-700 mt-2">
                Proses:{" "}
                <span className="font-medium text-amber-700">
                  {progress.status}
                </span>
              </p>
            </div>
            <span className="ml-4 text-green-700 font-semibold">
              {progress.progress}%
            </span>
          </div>
        ) : (
          <p className="text-gray-500">Belum ada pengajuan terbaru</p>
        )}
      </div>

      {/* Riwayat Singkat */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-green-800">
          Riwayat Singkat
        </h2>
        {recent.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2 text-gray-700">ID Sampel</th>
                <th className="py-2 text-gray-700">Tanggal</th>
                <th className="py-2 text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-2">{item.sample_id}</td>
                  <td className="py-2">
                    {new Date(item.tanggal).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </td>
                  <td
                    className={`py-2 font-medium ${
                      item.status === "Selesai"
                        ? "text-green-700"
                        : "text-amber-700"
                    }`}
                  >
                    {item.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">Belum ada riwayat pengajuan</p>
        )}
      </div>

      {/* Info / Tips */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
        <p className="text-amber-800">
          💡 Tips: Pastikan sampel tanah dikirim sesuai instruksi agar hasil uji
          lebih akurat.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
