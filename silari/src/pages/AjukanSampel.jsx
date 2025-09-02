import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Eye, BarChart2 } from "lucide-react";

function AjukanSampel() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [jenisTanah, setJenisTanah] = useState("Lempung");
  const [luasLahan, setLuasLahan] = useState("");
  const [rekomendasi, setRekomendasi] = useState([]);
  const [simulasi, setSimulasi] = useState({ pH: 6.5, N: 2.1, K: 1.5 });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/pembayaran");
  };

  useEffect(() => {
    // Simulasi pH, N, K berdasarkan jenis tanah
    let sim = { pH: 6.5, N: 2.1, K: 1.5 };
    let rekom = [];

    switch (jenisTanah) {
      case "Lempung":
        sim = { pH: 6.5, N: 2.1, K: 1.5 };
        rekom = ["Sayuran", "Tanaman hias"];
        break;
      case "Pasir":
        sim = { pH: 7.0, N: 1.0, K: 0.8 };
        rekom = ["Kaktus & Sukulen"];
        break;
      case "Gambut":
        sim = { pH: 5.5, N: 2.5, K: 1.0 };
        rekom = ["Padi atau tanaman rawa"];
        break;
      case "Humus":
        sim = { pH: 6.8, N: 2.2, K: 1.8 };
        rekom = ["Sayuran organik"];
        break;
    }

    if (luasLahan && Number(luasLahan) > 500) {
      rekom = rekom.map((r) => r + " (cocok untuk lahan luas)");
    }

    setSimulasi(sim);
    setRekomendasi(rekom);
  }, [jenisTanah, luasLahan]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-4">Ajukan Sampel Tanah</h1>
      <p className="text-green-700 mb-6">
        Isi form berikut untuk mengajukan sampel tanah Anda ke laboratorium.
      </p>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-lg max-w-lg border-t-4 border-green-500 flex-1"
        >
          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Nama Lengkap</label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Alamat</label>
            <input
              type="text"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Masukkan alamat"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Jenis Tanah</label>
            <select
              value={jenisTanah}
              onChange={(e) => setJenisTanah(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="Lempung">Lempung</option>
              <option value="Pasir">Pasir</option>
              <option value="Gambut">Gambut</option>
              <option value="Humus">Humus</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Luas Lahan (m²)</label>
            <input
              type="number"
              value={luasLahan}
              onChange={(e) => setLuasLahan(e.target.value)}
              placeholder="Contoh: 100"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">Keterangan Tambahan</label>
            <textarea
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Misal jenis tanaman atau lokasi lahan"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            className="bg-green-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-600 transition w-full"
          >
            Ajukan Sampel
          </button>
        </form>

        {/* Sidebar Preview */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
              <Eye className="w-5 h-5" /> Preview Pengajuan
            </h2>
            <div className="text-sm text-gray-700 space-y-1">
              <p><span className="font-semibold">Nama:</span> {nama || "-"}</p>
              <p><span className="font-semibold">Alamat:</span> {alamat || "-"}</p>
              <p><span className="font-semibold">Jenis Tanah:</span> {jenisTanah}</p>
              <p><span className="font-semibold">Luas Lahan:</span> {luasLahan || "-"}</p>
              <p><span className="font-semibold">Keterangan:</span> {keterangan || "-"}</p>
            </div>
          </div>

          {/* Simulasi Hasil Uji */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
              <BarChart2 className="w-5 h-5" /> Simulasi Hasil Uji
            </h2>
            <div className="space-y-2">
              <div>
                <span className="text-green-700 font-medium">pH Tanah:</span>
                <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(simulasi.pH / 14) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">{simulasi.pH}</span>
              </div>
              <div>
                <span className="text-green-700 font-medium">Nitrogen (N %):</span>
                <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(simulasi.N / 5) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">{simulasi.N}</span>
              </div>
              <div>
                <span className="text-green-700 font-medium">Kalium (K %):</span>
                <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(simulasi.K / 5) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">{simulasi.K}</span>
              </div>
            </div>

            <div className="mt-3">
              <p className="text-green-700 font-medium mb-1">Rekomendasi Tanaman:</p>
              <ul className="text-green-700 text-sm list-disc pl-5 space-y-1">
                {rekomendasi.length > 0 ? rekomendasi.map((r, i) => <li key={i}>{r}</li>) : <li>-</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AjukanSampel;
