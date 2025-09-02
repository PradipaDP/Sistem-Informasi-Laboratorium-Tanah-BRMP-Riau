export default function Profile() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Profil Akun</h1>

      <div className="space-y-4">
        <div>
          <p className="text-gray-600">Nama</p>
          <p className="font-semibold">Dio Pradipa</p>
        </div>
        <div>
          <p className="text-gray-600">Email</p>
          <p className="font-semibold">dio@example.com</p>
        </div>
        <div>
          <p className="text-gray-600">Role</p>
          <p className="font-semibold">Pengguna</p>
        </div>
      </div>
    </div>
  );
}
