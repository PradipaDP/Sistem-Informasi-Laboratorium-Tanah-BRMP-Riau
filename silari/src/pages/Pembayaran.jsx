function Pembayaran() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Pembayaran</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg max-w-lg border-t-4 border-green-500">
        <p className="text-green-700 mb-4">
          Estimasi biaya pengujian sampel tanah Anda adalah:
        </p>
        <p className="text-3xl font-bold text-green-600 mb-6">Rp 250.000</p>

        <p className="text-green-700 mb-2">Silakan lakukan pembayaran ke rekening berikut:</p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="font-semibold text-green-800">Bank BRI</p>
          <p>No. Rekening: <span className="font-bold text-green-700">1234-5678-9999</span></p>
          <p>a.n. BRMP Riau</p>
        </div>

        <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition w-full">
          Konfirmasi Pembayaran
        </button>

        {/* Tips Pembayaran */}
        <div className="mt-6 bg-green-50 border-l-4 border-green-600 p-4 rounded-lg text-green-700 text-sm">
          <p>Tips:</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Pastikan nomor rekening dan nama penerima sesuai.</li>
            <li>Simpan bukti transfer untuk konfirmasi.</li>
            <li>Setelah konfirmasi, cek status pengujian di dashboard.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Pembayaran;
