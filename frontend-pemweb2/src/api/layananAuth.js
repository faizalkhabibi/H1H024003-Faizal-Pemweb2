import klien from './klien'
import { konfigurasiAPI } from './konfigurasi'

export async function login(email, kataSandi) {

    let dataLogin

    if (konfigurasiAPI.backend === 'fiber') {

        dataLogin = {
            email: email,
            kata_sandi: kataSandi
        }

    } else {

        dataLogin = {
            email: email,
            password: kataSandi
        }

    }

    const respons = await klien.post(
        '/auth/login',
        dataLogin
    )

    return respons.data

}

export async function ambilProfil() {

    const respons = await klien.get('/auth/profil')

    return respons.data

}

export async function logout() {

    const respons = await klien.post('/auth/logout')

    return respons.data

}
