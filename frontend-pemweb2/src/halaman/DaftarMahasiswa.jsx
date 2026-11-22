import { useEffect, useState } from 'react'
import {
    ambilDaftarMahasiswa,
    hapusMahasiswa
} from '../api/layananMahasiswa'
import FormMahasiswa from './FormMahasiswa'

export default function DaftarMahasiswa() {

    // Menampung daftar mahasiswa
    const [daftar, setDaftar] = useState([])

    // Menampung informasi pagination
    const [meta, setMeta] = useState(null)

    // Nomor halaman
    const [halaman, setHalaman] = useState(1)

    // Kata kunci pencarian
    const [cari, setCari] = useState('')

    // Status loading
    const [sedangMemuat, setSedangMemuat] = useState(false)

    // Pesan error
    const [pesanGalat, setPesanGalat] = useState('')

    // Pemicu pengambilan ulang data
    const [muatUlang, setMuatUlang] = useState(0)

    async function tanganiHapus(id) {

        const yakin = window.confirm(
            'Apakah Anda yakin ingin menghapus mahasiswa ini?'
        )

        if (!yakin) {
            return
        }

        try {

            await hapusMahasiswa(id)

            alert('Data mahasiswa berhasil dihapus')

            setMuatUlang((nilai) => nilai + 1)

        } catch (galat) {

            alert(
                galat.response?.data?.pesan ||
                'Gagal menghapus mahasiswa'
            )

        }

    }

    useEffect(() => {

        let dibatalkan = false

        async function muatData() {

            setSedangMemuat(true)
            setPesanGalat('')

            try {

                const hasil = await ambilDaftarMahasiswa({

                    page: halaman,
                    cari: cari,
                    per_halaman: 10,

                })

                if (dibatalkan === false) {

                    setDaftar(hasil.data)
                    setMeta(hasil.meta)

                }

            } catch {

                if (dibatalkan === false) {

                    setPesanGalat(
                        'Gagal memuat data mahasiswa'
                    )

                }

            } finally {

                if (dibatalkan === false) {

                    setSedangMemuat(false)

                }

            }

        }

        // Debounce 400 milidetik
        const penunda = setTimeout(muatData, 400)

        // Membersihkan proses sebelumnya
        return () => {

            dibatalkan = true

            clearTimeout(penunda)

        }

    }, [halaman, cari, muatUlang])

    return (

        <div style={{
            maxWidth: 900,
            margin: '40px auto',
            padding: 20
        }}>

            <h1>Daftar Mahasiswa</h1>

            <FormMahasiswa
                onSelesai={() => {
                    setMuatUlang((nilai) => nilai + 1)
                }}
            />

            <input
                type="search"
                placeholder="Cari nama atau NIM"
                value={cari}
                onChange={(peristiwa) => {

                    setHalaman(1)

                    setCari(peristiwa.target.value)

                }}
                style={{
                    width: '100%',
                    padding: 10,
                    marginBottom: 15
                }}
            />

            {sedangMemuat && (
                <p>Memuat data...</p>
            )}

            {pesanGalat && (
                <p style={{ color: 'crimson' }}>
                    {pesanGalat}
                </p>
            )}

            {sedangMemuat === false && daftar.length === 0 && (
                <p>Data tidak ditemukan</p>
            )}

            <table
                border="1"
                cellPadding="8"
                style={{
                    width: '100%',
                    marginTop: 16,
                    borderCollapse: 'collapse'
                }}
            >

                <thead>

                    <tr>

                        <th>NIM</th>

                        <th>Nama</th>

                        <th>Angkatan</th>

                        <th>IPK</th>

                        <th>Aksi</th>

                    </tr>

                </thead>

                <tbody>

                    {daftar.map((mahasiswa) => (

                        <tr key={mahasiswa.id}>

                            <td>{mahasiswa.nim}</td>

                            <td>{mahasiswa.nama}</td>

                            <td>{mahasiswa.angkatan}</td>

                            <td>{mahasiswa.ipk}</td>

                            <td>
                                <button
                                    onClick={() => tanganiHapus(mahasiswa.id)}
                                    style={{
                                        backgroundColor: 'red',
                                        color: 'white',
                                        border: 'none',
                                        padding: 8,
                                        cursor: 'pointer'
                                    }}
                                >
                                    Hapus
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {meta && (

                <div style={{ marginTop: 16 }}>

                    <button
                        onClick={() => setHalaman(halaman - 1)}
                        disabled={halaman <= 1}
                    >

                        Sebelumnya

                    </button>

                    <span style={{ margin: '0 12px' }}>

                        Halaman {meta.current_page} dari {meta.last_page}

                    </span>

                    <button
                        onClick={() => setHalaman(halaman + 1)}
                        disabled={meta.current_page >= meta.last_page}
                    >

                        Berikutnya

                    </button>

                </div>

            )}

        </div>

    )

}
