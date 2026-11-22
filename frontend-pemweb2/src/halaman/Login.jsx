import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/layananAuth'

export default function Login() {

    // Menampung input email
    const [email, setEmail] = useState('')

    // Menampung input password
    const [kataSandi, setKataSandi] = useState('')

    // Menampung pesan error
    const [pesanGalat, setPesanGalat] = useState('')

    // Status proses login
    const [sedangMemuat, setSedangMemuat] = useState(false)

    const navigasi = useNavigate()

    async function tanganiKirim(peristiwa) {

        peristiwa.preventDefault()

        setPesanGalat('')
        setSedangMemuat(true)

        try {

            // Memanggil API login
            const hasil = await login(email, kataSandi)

            // Menyimpan token
            sessionStorage.setItem(
                'token',
                hasil.data.token
            )

            // Berpindah ke halaman mahasiswa
            navigasi('/mahasiswa')

        } catch (galat) {

            if (galat.response) {

                setPesanGalat(
                    galat.response.data.pesan ||
                    'Email atau kata sandi tidak sesuai'
                )

            } else {

                setPesanGalat(
                    'Tidak dapat menghubungi server'
                )

            }

        } finally {

            setSedangMemuat(false)

        }
    }

    return (

        <div style={{
            maxWidth: 360,
            margin: '80px auto',
            padding: 20
        }}>

            <h1>Masuk</h1>

            {pesanGalat && (
                <p style={{ color: 'crimson' }}>
                    {pesanGalat}
                </p>
            )}

            <form onSubmit={tanganiKirim}>

                <div style={{ marginBottom: 15 }}>

                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(peristiwa) =>
                            setEmail(peristiwa.target.value)
                        }
                        required
                        style={{
                            display: 'block',
                            width: '100%',
                            padding: 8
                        }}
                    />

                </div>

                <div style={{ marginBottom: 15 }}>

                    <label htmlFor="kata-sandi">
                        Kata Sandi
                    </label>

                    <input
                        id="kata-sandi"
                        type="password"
                        value={kataSandi}
                        onChange={(peristiwa) =>
                            setKataSandi(peristiwa.target.value)
                        }
                        required
                        style={{
                            display: 'block',
                            width: '100%',
                            padding: 8
                        }}
                    />

                </div>

                <button
                    type="submit"
                    disabled={sedangMemuat}
                >

                    {sedangMemuat
                        ? 'Memproses...'
                        : 'Masuk'
                    }

                </button>

            </form>

        </div>

    )
}
