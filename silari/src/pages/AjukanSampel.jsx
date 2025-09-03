// AjukanSampel.jsx - FIXED VERSION (Navigation Issue Fixed)
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Eye, BarChart2, AlertCircle } from "lucide-react";

function AjukanSampel() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [jenisTanah, setJenisTanah] = useState("Lempung");
  const [luasLahan, setLuasLahan] = useState("");
  const [rekomendasi, setRekomendasi] = useState([]);
  const [simulasi, setSimulasi] = useState({ pH: 0, N: 0, K: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("Submitting data:", {
        nama,
        alamat,
        jenis_tanah: jenisTanah,
        luas_lahan: Number(luasLahan),
        keterangan,
      });

      const res = await fetch("http://localhost:3000/api/sampel/ajukan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          alamat,
          jenis_tanah: jenisTanah,
          luas_lahan: Number(luasLahan),
          keterangan,
        }),
      });

      const data = await res.json();
      console.log("Response ajukan sampel:", data);

      if (res.ok && data.success) {
        // FIX 1: Remove alert that blocks navigation
        console.log(`Sampel berhasil diajukan! Kode: ${data.sample_code}`);

        // FIX 2: Navigate immediately without alert
        navigate(`/pembayaran/${data.sample_code}`, {
          // FIX 3: Pass state to payment page for better UX
          state: {
            message: `Sampel berhasil diajukan! Kode: ${data.sample_code}`,
            sampleData: {
              nama,
              alamat,
              jenis_tanah: jenisTanah,
              luas_lahan: Number(luasLahan),
              keterangan,
            },
          },
        });

        // Alternative FIX: If you want to keep the alert, use setTimeout
        // alert(`Sampel berhasil diajukan! Kode: ${data.sample_code}`);
        // setTimeout(() => {
        //   navigate(`/pembayaran/${data.sample_code}`);
        // }, 100);
      } else {
        throw new Error(data.message || "Gagal mengajukan sampel");
      }
    } catch (err) {
      console.error("Error submit sample:", err);
      setError(err.message || "Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  // Fetch simulasi data (unchanged)
  useEffect(() => {
    const fetchSimulasi = async () => {
      if (!luasLahan || !jenisTanah) {
        setSimulasi({ pH: 0, N: 0, K: 0 });
        setRekomendasi([]);
        return;
      }

      try {
        const res = await fetch(
          `http://localhost:3000/api/sampel/simulasi-uji/${jenisTanah}?luasLahan=${luasLahan}`
        );
        const data = await res.json();
        console.log("Response simulasi:", data);

        if (res.ok && data.simulasi) {
          setSimulasi(data.simulasi);
          setRekomendasi(data.rekomendasi || []);
        }
      } catch (err) {
        console.error("Error fetching simulasi:", err);
      }
    };

    const timeoutId = setTimeout(fetchSimulasi, 300);
    return () => clearTimeout(timeoutId);
  }, [jenisTanah, luasLahan]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-4">
        Ajukan Sampel Tanah
      </h1>
      <p className="text-green-700 mb-6">
        Isi form berikut untuk mengajukan sampel tanah Anda ke laboratorium.
      </p>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-lg max-w-lg border-t-4 border-green-500 flex-1"
        >
          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">
              Nama Lengkap *
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama lengkap"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">
              Alamat *
            </label>
            <textarea
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Masukkan alamat lengkap"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              rows="3"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">
              Jenis Tanah *
            </label>
            <select
              value={jenisTanah}
              onChange={(e) => setJenisTanah(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
              disabled={loading}
            >
              <option value="Lempung">Lempung</option>
              <option value="Pasir">Pasir</option>
              <option value="Gambut">Gambut</option>
              <option value="Humus">Humus</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">
              Luas Lahan (m²) *
            </label>
            <input
              type="number"
              value={luasLahan}
              onChange={(e) => setLuasLahan(e.target.value)}
              placeholder="Contoh: 100"
              min="1"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-6">
            <label className="block mb-1 font-medium text-gray-700">
              Keterangan Tambahan
            </label>
            <textarea
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Misal: jenis tanaman yang ingin ditanam, kondisi lahan, dll"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              rows="3"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full font-semibold px-6 py-3 rounded-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            } text-white`}
          >
            {loading ? "Mengajukan..." : "Ajukan Sampel"}
          </button>
        </form>

        {/* Sidebar Preview */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5" /> Preview Pengajuan
            </h2>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <span className="font-semibold">Nama:</span> {nama || "-"}
              </p>
              <p>
                <span className="font-semibold">Alamat:</span> {alamat || "-"}
              </p>
              <p>
                <span className="font-semibold">Jenis Tanah:</span> {jenisTanah}
              </p>
              <p>
                <span className="font-semibold">Luas Lahan:</span>{" "}
                {luasLahan ? `${luasLahan} m²` : "-"}
              </p>
              <p>
                <span className="font-semibold">Keterangan:</span>{" "}
                {keterangan || "-"}
              </p>
            </div>
          </div>

          {/* Simulasi Hasil Uji */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
              <BarChart2 className="w-5 h-5" /> Simulasi Hasil Uji
            </h2>

            {simulasi.pH > 0 ? (
              <div className="space-y-3">
                <div>
                  <span className="text-green-700 font-medium">pH Tanah:</span>
                  <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(simulasi.pH / 14) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{simulasi.pH}</span>
                </div>

                <div>
                  <span className="text-green-700 font-medium">
                    Nitrogen (N %):
                  </span>
                  <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(simulasi.N / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{simulasi.N}%</span>
                </div>

                <div>
                  <span className="text-green-700 font-medium">
                    Kalium (K %):
                  </span>
                  <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(simulasi.K / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{simulasi.K}%</span>
                </div>

                <div className="mt-4">
                  <p className="text-green-700 font-medium mb-2">
                    Rekomendasi Tanaman:
                  </p>
                  <ul className="text-green-700 text-sm list-disc pl-5 space-y-1">
                    {rekomendasi.length > 0 ? (
                      rekomendasi.map((r, i) => <li key={i}>{r}</li>)
                    ) : (
                      <li>Belum ada rekomendasi</li>
                    )}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-sm italic">
                Isi jenis tanah dan luas lahan untuk melihat simulasi
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AjukanSampel;
