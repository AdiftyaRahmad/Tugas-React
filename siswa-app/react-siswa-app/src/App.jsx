import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [siswa, setSiswa] = useState([]);
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://127.0.0.1:8000/api/siswa";

  // Ambil data siswa
  const getSiswa = async () => {
    try {
      const response = await axios.get(API_URL);
      setSiswa(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    getSiswa();
  }, []);

  // Tambah siswa
  const tambahSiswa = async () => {
    try {
      await axios.post(API_URL, {
        nama,
        kelas,
      });

      setNama("");
      setKelas("");

      getSiswa();
    } catch (error) {
      console.error("Gagal menambah data:", error);
    }
  };

  // Isi form untuk edit
  const editSiswa = (item) => {
    setEditId(item.id);
    setNama(item.nama);
    setKelas(item.kelas);
  };

  // Update siswa
  const updateSiswa = async () => {
    try {
      await axios.put(`${API_URL}/${editId}`, {
        nama,
        kelas,
      });

      setEditId(null);
      setNama("");
      setKelas("");

      getSiswa();
    } catch (error) {
      console.error("Gagal update data:", error);
    }
  };

  // Hapus siswa
  const hapusSiswa = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      getSiswa();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  return (
    <div className="container">
      <h1>CRUD Data Siswa</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Masukkan Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <input
          type="text"
          placeholder="Masukkan Kelas"
          value={kelas}
          onChange={(e) => setKelas(e.target.value)}
        />

        {editId ? (
          <button onClick={updateSiswa}>Update</button>
        ) : (
          <button onClick={tambahSiswa}>Tambah</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Kelas</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {siswa.length > 0 ? (
            siswa.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.nama}</td>
                <td>{item.kelas}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editSiswa(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="hapus-btn"
                    onClick={() => hapusSiswa(item.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">Belum ada data siswa</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;