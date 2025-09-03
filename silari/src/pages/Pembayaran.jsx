// Pembayaran.jsx - Updated to show success message
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle,
  CreditCard,
  Upload,
  ArrowLeft,
  Loader2,
} from "lucide-react";

function Pembayaran() {
  const { sampleId } = useParams();
  const navigate = useNavigate();
  const location = useLocation(); // Add this to get state from navigation
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [buktiTransfer, setBuktiTransfer] = useState("");
  const [showConfirmForm, setShowConfirmForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Show success message from navigation state
  useEffect(() => {
    if (location.state?.message) {
      setShowSuccessMessage(true);
      // Auto hide after 5 seconds
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
  }, [location.state]);

  useEffect(() => {
    const fetchPaymentInfo = async () => {
      if (!sampleId) {
        setError("Sample ID tidak ditemukan");
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching payment info for:", sampleId);
        const res = await fetch(
          `http://localhost:3000/api/pembayaran/info/${sampleId}`
        );
        const data = await res.json();

        console.log("Payment info response:", data);

        if (res.ok && data.success) {
          setPaymentInfo(data.data);
        } else {
          throw new Error(
            data.message || data.error || "Gagal memuat info pembayaran"
          );
        }
      } catch (err) {
        console.error("Error fetching payment info:", err);
        setError(
          err.message || "Terjadi kesalahan saat memuat data pembayaran"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentInfo();
  }, [sampleId]);

  const handleConfirmPayment = async (e) => {
    e.preventDefault();
    setConfirming(true);

    try {
      if (!buktiTransfer || buktiTransfer.trim().length < 5) {
        throw new Error("Masukkan keterangan bukti transfer yang valid");
      }

      const res = await fetch(
        "http://localhost:3000/api/pembayaran/konfirmasi",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sample_code: sampleId,
            bukti_transfer: buktiTransfer.trim(),
            metode: "Transfer Bank",
          }),
        }
      );

      const data = await res.json();
      console.log("Confirm payment response:", data);

      if (res.ok && data.success) {
        alert(
          "Konfirmasi pembayaran berhasil! Status sampel Anda akan diverifikasi dalam 1-2 hari kerja."
        );
        navigate("/riwayat");
      } else {
        throw new Error(
          data.message || data.error || "Gagal konfirmasi pembayaran"
        );
      }
    } catch (err) {
      console.error("Error confirming payment:", err);
      alert(err.message || "Terjadi kesalahan saat konfirmasi pembayaran");
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-64">
        <div className="flex items-center gap-2 text-green-600">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Memuat informasi pembayaran...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-red-700 mb-2">Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => navigate("/ajukan-sampel")}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Kembali ke Pengajuan
          </button>
        </div>
      </div>
    );
  }

  if (!paymentInfo) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Data pembayaran tidak ditemukan</p>
      </div>
    );
  }

  const isAlreadyPaid = paymentInfo.payment_status !== "Belum Dibayar";

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Success Message */}
      {showSuccessMessage && location.state?.message && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700">
          <CheckCircle className="w-5 h-5" />
          <span>{location.state.message}</span>
          <button
            onClick={() => setShowSuccessMessage(false)}
            className="ml-auto text-green-500 hover:text-green-700"
          >
            ×
          </button>
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-green-600 hover:text-green-700 mb-4 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </button>

      <h1 className="text-3xl font-bold text-green-800 mb-6 flex items-center gap-3">
        <CreditCard className="w-8 h-8" />
        Pembayaran Sampel
      </h1>

      {/* Rest of your existing payment component code... */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Payment Information */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            Informasi Pembayaran
          </h2>

          {/* Sample Details */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-green-800 mb-2">Detail Sampel</h3>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Kode Sampel:</span>{" "}
                {paymentInfo.sample_code}
              </p>
              <p>
                <span className="font-medium">Nama:</span> {paymentInfo.nama}
              </p>
              <p>
                <span className="font-medium">Jenis Tanah:</span>{" "}
                {paymentInfo.jenis_tanah}
              </p>
              <p>
                <span className="font-medium">Luas Lahan:</span>{" "}
                {paymentInfo.luas_lahan} m²
              </p>
              {paymentInfo.keterangan && (
                <p>
                  <span className="font-medium">Keterangan:</span>{" "}
                  {paymentInfo.keterangan}
                </p>
              )}
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Biaya Pengujian Tanah</span>
              <span className="font-semibold">
                Rp {paymentInfo.jumlah.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-green-600 border-t pt-2">
              <span>Total</span>
              <span>Rp {paymentInfo.jumlah.toLocaleString("id-ID")}</span>
            </div>
          </div>

          {/* Payment Status */}
          <div className="mt-4 p-3 rounded-lg border">
            <div className="flex items-center gap-2">
              {isAlreadyPaid ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-700 font-medium">
                    Status: {paymentInfo.payment_status}
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-amber-700 font-medium">
                    Status: Belum Dibayar
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Payment Instructions - Rest of your existing code */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            Cara Pembayaran
          </h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-3">Transfer Bank</h3>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Bank:</strong> BRI
              </p>
              <p>
                <strong>No. Rekening:</strong> 1234-5678-9999
              </p>
              <p>
                <strong>Atas Nama:</strong> BRMP Riau
              </p>
              <p>
                <strong>Jumlah:</strong> Rp{" "}
                {paymentInfo.jumlah.toLocaleString("id-ID")}
              </p>
            </div>

            <button
              onClick={() => setShowConfirmForm(!showConfirmForm)}
              className="mt-4 w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              Konfirmasi Pembayaran
            </button>

            {showConfirmForm && (
              <form onSubmit={handleConfirmPayment} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bukti Transfer / Keterangan *
                  </label>
                  <textarea
                    value={buktiTransfer}
                    onChange={(e) => setBuktiTransfer(e.target.value)}
                    placeholder="Masukkan nomor referensi transfer atau keterangan"
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                    rows="3"
                    required
                    disabled={confirming}
                  />
                </div>

                <button
                  type="submit"
                  disabled={confirming || !buktiTransfer.trim()}
                  className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {confirming ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    "Kirim Konfirmasi"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pembayaran;
