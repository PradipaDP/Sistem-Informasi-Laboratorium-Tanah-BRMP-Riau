import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      {/* Header Atas dengan Profil */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1 text-green-800">
            Selamat Datang, Dio 👋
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
            src="https://ui-avatars.com/api/?name=Dio&background=34d399&color=fff"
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
          <p className="text-3xl font-bold mt-2">5</p>
        </div>
        <div className="bg-amber-600 text-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold">Menunggu Verifikasi</h2>
          <p className="text-3xl font-bold mt-2">2</p>
        </div>
        <div className="bg-green-700 text-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold">Hasil Uji Tersedia</h2>
          <p className="text-3xl font-bold mt-2">3</p>
        </div>
      </div>

      {/* Progress Pengajuan Terakhir */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-green-800">Status Pengajuan Terakhir</h2>
        <div className="flex items-center">
          <div className="flex-1">
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-green-600 h-4 rounded-full w-2/4"></div>
            </div>
            <p className="text-sm text-gray-700 mt-2">
              Proses: <span className="font-medium text-amber-700">Menunggu Pengiriman Sampel</span>
            </p>
          </div>
          <span className="ml-4 text-green-700 font-semibold">2/4</span>
        </div>
      </div>

      {/* Notifikasi */}
      <div className="bg-green-50 border border-green-200 p-4 rounded-2xl mb-8">
        <p className="text-green-800">
          📢 Hasil uji dari pengajuan <span className="font-medium">#SMP-004</span> sudah tersedia!
          Silakan cek di menu <span className="font-semibold">Riwayat</span>.
        </p>
      </div>

      {/* Riwayat Singkat */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-green-800">Riwayat Singkat</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-gray-700">ID Sampel</th>
              <th className="py-2 text-gray-700">Tanggal</th>
              <th className="py-2 text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2">#SMP-005</td>
              <td className="py-2">27 Agustus 2025</td>
              <td className="py-2 text-amber-700 font-medium">Menunggu Verifikasi</td>
            </tr>
            <tr className="border-b">
              <td className="py-2">#SMP-004</td>
              <td className="py-2">20 Agustus 2025</td>
              <td className="py-2 text-green-700 font-medium">Selesai</td>
            </tr>
            <tr>
              <td className="py-2">#SMP-003</td>
              <td className="py-2">15 Agustus 2025</td>
              <td className="py-2 text-green-700 font-medium">Selesai</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Info / Tips */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
        <p className="text-amber-800">
          💡 Tips: Pastikan sampel tanah dikirim sesuai instruksi agar hasil uji lebih akurat.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
