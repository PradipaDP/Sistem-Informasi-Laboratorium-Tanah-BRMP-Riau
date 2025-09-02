import { useState } from "react";
import { AlertCircle, CheckCircle2, FileDown, Eye } from "lucide-react";

function Riwayat() {
  const [selectedHasil, setSelectedHasil] = useState(null);

  // Fungsi buat generate catatan otomatis berdasarkan hasil uji
  const generateCatatan = (hasil) => {
    if (!hasil) return "";
    const { data } = hasil;
    const pH = data.find((d) => d.param === "pH Tanah")?.nilai;
    const N = data.find((d) => d.param === "Nitrogen")?.nilai;
    const P = data.find((d) => d.param === "Fosfor")?.nilai;
    const K = data.find((d) => d.param === "Kalium")?.nilai;

    let rekom = "Tanah ini ";

    // pH
    if (pH < 5.5) rekom += "terlalu asam, ";
    else if (pH > 7.5) rekom += "terlalu basa, ";
    else rekom += "memiliki pH netral, ";

    // N
    if (N < 0.1) rekom += "kandungan Nitrogen rendah, ";
    else if (N < 0.2) rekom += "kandungan Nitrogen cukup, ";
    else rekom += "kandungan Nitrogen tinggi, ";

    // P
    if (P < 0.05) rekom += "Fosfor rendah, ";
    else if (P < 0.15) rekom += "Fosfor cukup, ";
    else rekom += "Fosfor tinggi, ";

    // K
    if (K < 0.1) rekom += "Kalium rendah. ";
    else if (K < 0.2) rekom += "Kalium cukup. ";
    else rekom += "Kalium tinggi. ";

    rekom += "Sesuai untuk tanaman sayuran ringan.";
    return rekom;
  };

  const data = [
    {
      id: "SMP-001",
      status: "Menunggu Verifikasi",
      biaya: "Rp 250.000",
      progress: 20,
      hasilUji: null,
    },
    {
      id: "SMP-002",
      status: "Sedang Diproses",
      biaya: "Rp 300.000",
      progress: 60,
      hasilUji: null,
    },
    {
      id: "SMP-003",
      status: "Selesai",
      biaya: "Rp 275.000",
      progress: 100,
      hasilUji: {
        id: "SMP-003",
        tanggal: "01/09/2025",
        pdfLink: "/hasil-uji/SMP-003.pdf",
        data: [
          { param: "pH Tanah", nilai: 6.5, satuan: "-", keterangan: "Normal" },
          { param: "Nitrogen", nilai: 0.15, satuan: "%", keterangan: "Cukup" },
          { param: "Fosfor", nilai: 0.08, satuan: "%", keterangan: "Rendah" },
          { param: "Kalium", nilai: 0.12, satuan: "%", keterangan: "Cukup" },
        ],
      },
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Riwayat Pengajuan Tes Lab Tanah
      </h1>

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
        <table className="w-full text-left border-collapse">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="px-6 py-3">No</th>
              <th className="px-6 py-3">ID Sampel</th>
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
                <td className="px-6 py-3">{row.biaya}</td>
                <td
                  className={`px-6 py-3 font-semibold flex items-center gap-2 ${
                    row.status === "Selesai"
                      ? "text-green-700"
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
                      className={`h-2 rounded-full ${
                        row.progress === 100
                          ? "bg-green-600"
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
                  {row.status === "Selesai" && (
                    <button
                      onClick={() => setSelectedHasil(row.hasilUji)}
                      className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"
                    >
                      <Eye className="w-4 h-4" />
                      Lihat Hasil Uji
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bukti Pengajuan */}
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
          </div>
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition">
            <FileDown className="w-5 h-5" />
            Download Bukti
          </button>
        </div>
      </div>

      {/* Tips */}
      <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
        <h2 className="font-semibold text-green-800 mb-2">Tips:</h2>
        <ul className="text-sm text-green-700 list-disc pl-5 space-y-1">
          <li>
            Gunakan wadah sampel yang bersih agar hasil uji lebih akurat.
          </li>
          <li>
            Proses uji tanah biasanya memakan waktu 3–5 hari kerja.
          </li>
          <li>
            Hasil uji dapat diunduh di menu <b>Dashboard</b> setelah status{" "}
            <b>Selesai</b>.
          </li>
        </ul>
      </div>

      {/* Modal Sertifikat Profesional + Catatan Informative */}
      {selectedHasil && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative overflow-hidden">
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
                <div className="text-white font-bold text-lg">
                  Hasil Uji Sampel {selectedHasil?.id || ""}
                  <div className="text-sm font-normal">
                    {selectedHasil?.tanggal || "01/09/2025"}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedHasil(null)}
                className="text-white font-bold text-xl hover:text-gray-200 transition z-10"
              >
                ×
              </button>
            </div>

            {/* Isi Hasil Uji */}
            <div className="p-5 relative z-10">
              <table className="w-full text-left border border-gray-200 rounded-lg mb-4">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-4 py-2">Parameter</th>
                    <th className="px-4 py-2">Nilai</th>
                    <th className="px-4 py-2">Satuan</th>
                    <th className="px-4 py-2">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedHasil?.data?.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0">
                      <td className="px-4 py-2 font-semibold">{row.param}</td>
                      <td className="px-4 py-2 font-semibold">{row.nilai}</td>
                      <td className="px-4 py-2">{row.satuan}</td>
                      <td className="px-4 py-2">{row.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Catatan Informative */}
              <div className="bg-green-50 p-3 rounded-lg mb-4">
                <p className="text-sm text-green-800 font-semibold">
                  Catatan:
                </p>
                <p className="text-gray-700 text-sm">
                  {generateCatatan(selectedHasil)}
                </p>
              </div>

              {/* Tombol */}
              <div className="flex justify-end gap-2">
                {selectedHasil?.pdfLink && (
                  <a
                    href={selectedHasil.pdfLink}
                    target="_blank"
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
