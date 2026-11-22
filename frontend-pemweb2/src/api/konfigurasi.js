const backend = import.meta.env.VITE_API_TARGET || 'laravel'

const daftarBackend = {

    laravel: import.meta.env.VITE_API_LARAVEL,

    fiber: import.meta.env.VITE_API_FIBER,

}

if (!daftarBackend[backend]) {

    throw new Error('Konfigurasi backend tidak ditemukan')

}

export const konfigurasiAPI = {

    backend: backend,

    baseURL: daftarBackend[backend],

}
