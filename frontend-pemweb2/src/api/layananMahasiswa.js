import klien from './klien'
import { konfigurasiAPI } from './konfigurasi'

// Mengambil daftar mahasiswa
export async function ambilDaftarMahasiswa(parameter = {}) {

    const parameterAPI = { ...parameter }

    if (konfigurasiAPI.backend === 'fiber' && parameterAPI.page !== undefined) {

        parameterAPI.halaman = parameterAPI.page

        delete parameterAPI.page

    }

    const respons = await klien.get('/mahasiswa', {
        params: parameterAPI
    })

    const hasil = respons.data

    if (konfigurasiAPI.backend === 'fiber') {

        const pagination = hasil.pagination || hasil.meta || {}

        return {

            ...hasil,

            meta: {

                ...pagination,

                current_page: pagination.halaman,

                last_page: pagination.total_halaman

            }

        }

    }

    return hasil

}

// Mengambil detail mahasiswa berdasarkan ID
export async function ambilDetailMahasiswa(id) {

    const respons = await klien.get(`/mahasiswa/${id}`)

    return respons.data
}

// Menyimpan mahasiswa baru
export async function simpanMahasiswa(data) {

    const respons = await klien.post('/mahasiswa', data)

    return respons.data
}

// Menghapus mahasiswa
export async function hapusMahasiswa(id) {

    const respons = await klien.delete(`/mahasiswa/${id}`)

    return respons.data
}
