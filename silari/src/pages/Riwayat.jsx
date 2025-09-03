// Riwayat.jsx - FIXED VERSION
import { useState, useEffect } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileDown,
  Eye,
  Loader2,
  RefreshCw,
} from "lucide-react";

function Riwayat() {
  const [selectedHasil, setSelectedHasil] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingResults, setLoadingResults] = useState(false);

  // Fetch history data from API
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3000/api/riwayat?user_id=1"
      );
      const result = await response.json();

      if (response.ok && result.success) {
        setData(result.data);
      } else {
        throw new Error(result.message || "Failed to fetch history");
      }
    } catch (err) {
      console.error("Error fetching history:", err);
      setError(err.message || "Terjadi kesalahan saat memuat data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch test results
  const fetchTestResults = async (sampleCode) => {
    setLoadingResults(true);

    try {
      const response = await fetch(
        `http://localhost:3000/api/riwayat/hasil-uji/${sampleCode}`
      );
      const result = await response.json();

      if (response.ok && result.success) {
        setSelectedHasil(result.data);
      } else {
        throw new Error(result.message || "Hasil uji tidak ditemukan");
      }
    } catch (err) {
      console.error("Error fetching test results:", err);
      alert(err.message || "Gagal memuat hasil uji");
    } finally {
      setLoadingResults(false);
    }
  };

  // Generate recommendation based on test results
  const generateCatatan = (hasil) => {
    if (!hasil || !hasil.data) return "Data hasil uji tidak tersedia";

    const { data: testData } = hasil;
    const pH = testData.find((d) =>
      d.param.toLowerCase().includes("ph")
    )?.nilai;
    const N = testData.find((d) =>
      d.param.toLowerCase().includes("nitrogen")
    )?.nilai;
    const P = testData.find((d) =>
      d.param.toLowerCase().includes("fosfor")
    )?.nilai;
    const K = testData.find((d) =>
      d.param.toLowerCase().includes("kalium")
    )?.nilai;

    let rekom = "Berdasarkan hasil uji, tanah ini ";

    // pH Analysis
    if (pH) {
      if (pH < 5.5) rekom += "memiliki pH asam (perlu pengapuran), ";
      else if (pH > 7.5) rekom += "memiliki pH basa (perlu bahan organik), ";
      else rekom += "memiliki pH yang baik, ";
    }

    // Nitrogen Analysis
    if (N) {
      if (N < 0.1) rekom += "kandungan Nitrogen rendah (perlu pupuk N), ";
      else if (N < 0.2) rekom += "kandungan Nitrogen cukup, ";
      else rekom += "kandungan Nitrogen tinggi, ";
    }

    // Phosphorus Analysis
    if (P) {
      if (P < 0.05) rekom += "Fosfor rendah (perlu pupuk P), ";
      else if (P < 0.15) rekom += "Fosfor cukup, ";
      else rekom += "Fosfor tinggi, ";
    }

    // Potassium Analysis
    if (K) {
      if (K < 0.1) rekom += "dan Kalium rendah (perlu pupuk K). ";
      else if (K < 0.2) rekom += "dan Kalium cukup. ";
      else rekom += "dan Kalium tinggi. ";
    }

    // General recommendation
    if (pH && pH >= 6.0 && pH <= 7.0 && N >= 0.15 && P >= 0.08 && K >= 0.12) {
      rekom += "Tanah cocok untuk berbagai jenis tanaman sayuran dan buah.";
    } else {
      rekom += "Perlu perbaikan nutrisi tanah untuk hasil optimal.";
    }

    return rekom;
  };

  // Download proof handler
  const handleDownloadProof = async (sampleCode) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/riwayat/download-bukti/${sampleCode}`
      );
      const result = await response.json();

      if (response.ok && result.success) {
        // In a real app, you would redirect to the actual PDF
        alert(`Download link: ${result.download_url}`);
      } else {
        throw new Error(result.message || "Gagal membuat link download");
      }
    } catch (err) {
      console.error("Error downloading proof:", err);
      alert(err.message || "Gagal download bukti");
    }
  };

  // Create dummy test results for testing
  const createDummyResults = async (sampleCode) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/riwayat/create-dummy-results/${sampleCode}`,
        {
          method: "POST",
        }
      );
      const result = await response.json();

      if (response.ok && result.success) {
        alert("Dummy hasil uji berhasil dibuat!");
        fetchHistory(); // Refresh data
      } else {
        throw new Error(result.message || "Gagal membuat dummy hasil uji");
      }
    } catch (err) {
      console.error("Error creating dummy results:", err);
      alert(err.message || "Gagal membuat dummy hasil uji");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center gap-2 text-green-600">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Memuat riwayat...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-green-800">
          Riwayat Pengajuan Tes Lab Tanah
        </h1>
        <button
          onClick={fetchHistory}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg mb-6 flex items-center gap-3">
          <AlertCircle className="text-red-600" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Notifikasi */}
      <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg mb-6 flex items-center gap-3">
        <AlertCircle className="text-amber-600" />
        <p className="text-sm text-amber-700">
          Pastikan membawa bukti pengajuan saat menyerahkan sampel tanah di
          laboratorium.
        </p>
      </div>

      {/* Tabel Data */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {data.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>Belum ada riwayat pengajuan sampel</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-green-700 text-white">
              <tr>
                <th className="px-6 py-3">No</th>
                <th className="px-6 py-3">ID Sampel</th>
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Biaya</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Progress</th>
                <th className="px-6 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={row.id}
                  className="border-b hover:bg-green-50 transition"
                >
                  <td className="px-6 py-3">{i + 1}</td>
                  <td className="px-6 py-3 font-mono font-semibold text-green-700">
                    {row.id}
                  </td>
                  <td className="px-6 py-3">{row.tanggal_pengajuan}</td>
                  <td className="px-6 py-3">{row.biaya}</td>
                  <td
                    className={`px-6 py-3 font-semibold flex items-center gap-2 ${
                      row.status === "Selesai"
                        ? "text-green-700"
                        : row.status === "Sedang Diproses"
                        ? "text-blue-700"
                        : "text-amber-700"
                    }`}
                  >
                    {row.status === "Selesai" ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                    {row.status}
                  </td>
                  <td className="px-6 py-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          row.progress === 100
                            ? "bg-green-600"
                            : row.progress >= 75
                            ? "bg-blue-500"
                            : "bg-amber-500"
                        }`}
                        style={{ width: `${row.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600">
                      {row.progress}%
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      {row.status === "Selesai" && row.hasil_uji_id ? (
                        <button
                          onClick={() => fetchTestResults(row.id)}
                          disabled={loadingResults}
                          className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                        >
                          {loadingResults ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                          Lihat Hasil
                        </button>
                      ) : (
                        // Development helper - remove in production
                        <button
                          onClick={() => createDummyResults(row.id)}
                          className="flex items-center gap-2 bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600 transition text-xs"
                        >
                          Create Dummy
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Bukti Pengajuan */}
      {data.length > 0 && (
        <div className="mt-6 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <h2 className="font-semibold text-green-800 mb-3">
            Bukti Pengajuan Terbaru
          </h2>
          <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-green-50 transition">
            <div>
              <p className="text-sm text-gray-600">ID Sampel</p>
              <p className="font-mono font-semibold text-green-700">
                {data[0].id}
              </p>
              <p className="text-xs text-gray-500">
                Tanggal: {data[0].tanggal_pengajuan}
              </p>
            </div>
            <button
              onClick={() => handleDownloadProof(data[0].id)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
            >
              <FileDown className="w-5 h-5" />
              Download Bukti
            </button>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
        <h2 className="font-semibold text-green-800 mb-2">Tips:</h2>
        <ul className="text-sm text-green-700 list-disc pl-5 space-y-1">
          <li>Gunakan wadah sampel yang bersih agar hasil uji lebih akurat.</li>
          <li>Proses uji tanah biasanya memakan waktu 3–5 hari kerja.</li>
          <li>
            Hasil uji dapat dilihat di halaman ini setelah status <b>Selesai</b>
            .
          </li>
          <li>
            Download bukti pengajuan sebagai dokumentasi saat menyerahkan
            sampel.
          </li>
        </ul>
      </div>

      {/* Modal Hasil Uji */}
      {selectedHasil && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 text-6xl font-bold text-green-700 select-none pointer-events-none">
              LABORATORIUM
            </div>

            {/* Header */}
            <div className="bg-green-700 p-5 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-700">LAB</span>
                </div>
                <div className="text-white">
                  <div className="font-bold text-lg">
                    Hasil Uji Sampel {selectedHasil.id}
                  </div>
                  <div className="text-sm font-normal">
                    Tanggal: {selectedHasil.tanggal}
                  </div>
                  {selectedHasil.sample_info && (
                    <div className="text-xs opacity-90 mt-1">
                      {selectedHasil.sample_info.nama} -{" "}
                      {selectedHasil.sample_info.jenis_tanah}
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSelectedHasil(null)}
                className="text-white font-bold text-2xl hover:text-gray-200 transition z-10 w-8 h-8 flex items-center justify-center"
              >
                ×
              </button>
            </div>

            {/* Isi Hasil Uji */}
            <div className="p-5 relative z-10">
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-left border border-gray-200 rounded-lg">
                  <thead className="bg-green-50">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Parameter</th>
                      <th className="px-4 py-3 font-semibold">Nilai</th>
                      <th className="px-4 py-3 font-semibold">Satuan</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedHasil.data?.map((row, idx) => (
                      <tr key={idx} className="border-b last:border-0">
                        <td className="px-4 py-3 font-medium">{row.param}</td>
                        <td className="px-4 py-3 font-semibold">{row.nilai}</td>
                        <td className="px-4 py-3">{row.satuan}</td>
                        <td
                          className={`px-4 py-3 font-medium ${
                            row.keterangan === "Normal"
                              ? "text-green-600"
                              : row.keterangan === "Tinggi"
                              ? "text-blue-600"
                              : row.keterangan === "Cukup"
                              ? "text-green-600"
                              : "text-amber-600"
                          }`}
                        >
                          {row.keterangan}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Catatan & Rekomendasi */}
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-green-800 font-semibold mb-2">
                  Analisis & Rekomendasi:
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {generateCatatan(selectedHasil)}
                </p>
              </div>

              {/* Tombol Aksi */}
              <div className="flex justify-end gap-3">
                {selectedHasil?.pdfLink && (
                  <a
                    href={selectedHasil.pdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    <FileDown className="w-4 h-4" />
                    Unduh PDF
                  </a>
                )}
                <button
                  onClick={() => setSelectedHasil(null)}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Riwayat;
