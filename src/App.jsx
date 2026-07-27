import { useState } from "react";

function App() {
  // Menyimpan semua data mahasiswa
  const [mahasiswa, setMahasiswa] = useState([]);
  const [nama, setNama] = useState(""); // menyimpa nama mahasiswa
  const [editId, setEditId] = useState(null); // menyimpan id mahasiswa

  // Fungsi tambah atau update mahasiswa
  const simpanMahasiswa = () => {
    // Cek apakah input kosong
    if (nama.trim() === "") {
      alert("Nama mahasiswa harus diisi!");
      return;
    }

    // edit
    if (editId !== null) {
      const dataUpdate = mahasiswa.map((data) =>
        data.id === editId
          ? { ...data, nama: nama }
          : data
      );

      setMahasiswa(dataUpdate);
      setEditId(null);
    } else {
      // tambah data baru
      const dataBaru = {
        id: Date.now(),
        nama: nama,
      };

      setMahasiswa([...mahasiswa, dataBaru]);
    }

    // Kosongkan input
    setNama("");
  };

  // Fungsi menghapus mahasiswa
  const hapusMahasiswa = (id) => {
    const dataBaru = mahasiswa.filter(
      (data) => data.id !== id
    );

    setMahasiswa(dataBaru);
  };

  // masuk mode edit
  const editMahasiswa = (data) => {
    setNama(data.nama);
    setEditId(data.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 py-10 px-4">

      {/* Container utama */}
      <div className="max-w-4xl mx-auto">

        {/* Judul */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Data Mahasiswa
          </h1>

          <p className="text-slate-500 mt-2">
            Kelola data mahasiswa
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">

          <h2 className="text-xl font-semibold text-slate-700 mb-4">
            {editId !== null
              ? "Edit Data Mahasiswa"
              : "Tambah Mahasiswa"}
          </h2>

          {/* Form */}
          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Masukkan nama mahasiswa"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="flex-1 border border-slate-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={simpanMahasiswa}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              {editId !== null ? "Update" : "Tambah"}
            </button>

          </div>
        </div>

        {/* Card Tabel */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          {/* Header tabel */}
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold text-slate-700">
              Daftar Mahasiswa
            </h2>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">
                    No
                  </th>

                  <th className="px-6 py-3 text-left">
                    Nama
                  </th>

                  <th className="px-6 py-3 text-center">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody>

                {mahasiswa.length === 0 ? (

                  <tr>
                    <td
                      colSpan="3"
                      className="text-center py-8 text-slate-500"
                    >
                      Belum ada data mahasiswa
                    </td>
                  </tr>

                ) : (

                  mahasiswa.map((data, index) => (

                    <tr
                      key={data.id}
                      className="border-b hover:bg-slate-50"
                    >

                      <td className="px-6 py-4">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4 font-medium">
                        {data.nama}
                      </td>

                      <td className="px-6 py-4 text-center">

                        <button
                          onClick={() =>
                            editMahasiswa(data)
                          }
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg mr-2"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            hapusMahasiswa(data.id)
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                          Hapus
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;