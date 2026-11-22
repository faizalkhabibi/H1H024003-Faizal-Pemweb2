import { useState } from 'react'
import { simpanMahasiswa } from '../api/layananMahasiswa'

export default function FormMahasiswa({ onSelesai }) {

    const [form, setForm] = useState({
        nim: '',
        nama: '',
        angkatan: '',
        ipk: ''
    })

    const [galatValidasi, setGalatValidasi] = useState({})

    const [pesan, setPesan] = useState('')

    const [sedangMenyimpan, setSedangMenyimpan] = useState(false)

    function tanganiPerubahan(peristiwa) {

        const { name, value } = peristiwa.target

        setForm({
            ...form,
            [name]: value
        })

    }

    async function tanganiSimpan(peristiwa) {

        peristiwa.preventDefault()

        setGalatValidasi({})
        setPesan('')
        setSedangMenyimpan(true)

        try {

            const data = {
                nim: form.nim,
                nama: form.nama,
                angkatan: Number(form.angkatan),
                ipk: Number(form.ipk)
            }

            await simpanMahasiswa(data)

            setPesan('Mahasiswa berhasil ditambahkan')

            setForm({
                nim: '',
                nama: '',
                angkatan: '',
                ipk: ''
            })

            if (onSelesai) {
                onSelesai()
            }

        } catch (galat) {

            const respons = galat.response?.data

            if (respons?.errors) {

                setGalatValidasi(respons.errors)

            }

            setPesan(
                respons?.pesan ||
                'Gagal menambahkan mahasiswa'
            )

        } finally {

            setSedangMenyimpan(false)

        }

    }

    function tampilkanGalat(namaField) {

        return galatValidasi[namaField]?.map((pesan, index) => (

            <p key={index} style={{ color: 'red' }}>
                {pesan}
            </p>

        ))

    }

    return (

        <div style={{
            border: '1px solid #ccc',
            padding: 20,
            marginBottom: 20,
            borderRadius: 8
        }}>

            <h2>Tambah Mahasiswa</h2>

            {pesan && (
                <p>{pesan}</p>
            )}

            <form onSubmit={tanganiSimpan}>

                <div>
                    <label>NIM</label>

                    <input
                        name="nim"
                        value={form.nim}
                        onChange={tanganiPerubahan}
                        required
                    />

                    {tampilkanGalat('nim')}
                </div>

                <div>
                    <label>Nama</label>

                    <input
                        name="nama"
                        value={form.nama}
                        onChange={tanganiPerubahan}
                        required
                    />

                    {tampilkanGalat('nama')}
                </div>

                <div>
                    <label>Angkatan</label>

                    <input
                        type="number"
                        name="angkatan"
                        value={form.angkatan}
                        onChange={tanganiPerubahan}
                        required
                    />

                    {tampilkanGalat('angkatan')}
                </div>

                <div>
                    <label>IPK</label>

                    <input
                        type="number"
                        name="ipk"
                        min="0"
                        max="4"
                        step="0.01"
                        value={form.ipk}
                        onChange={tanganiPerubahan}
                        required
                    />

                    {tampilkanGalat('ipk')}
                </div>

                <button
                    type="submit"
                    disabled={sedangMenyimpan}
                >

                    {sedangMenyimpan
                        ? 'Menyimpan...'
                        : 'Simpan Mahasiswa'
                    }

                </button>

            </form>

        </div>

    )

}
