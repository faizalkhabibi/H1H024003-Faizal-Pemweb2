import axios from 'axios'
import { konfigurasiAPI } from './konfigurasi'

// Membuat instance Axios
const klien = axios.create({
    baseURL: konfigurasiAPI.baseURL,

    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },

    timeout: 10000,
})

// INTERCEPTOR REQUEST
// Menambahkan token autentikasi pada setiap permintaan.
klien.interceptors.request.use((konfigurasi) => {

    const token = sessionStorage.getItem('token')

    if (token) {
        konfigurasi.headers.Authorization = `Bearer ${token}`
    }

    return konfigurasi
})

// INTERCEPTOR RESPONSE
// Menangani respons error secara terpusat.
klien.interceptors.response.use(

    (respons) => {
        return respons
    },

    (galat) => {

        if (
            galat.response &&
            galat.response.status === 401
        ) {

            sessionStorage.removeItem('token')

            window.location.href = '/login'
        }

        return Promise.reject(galat)
    }
)

export default klien
