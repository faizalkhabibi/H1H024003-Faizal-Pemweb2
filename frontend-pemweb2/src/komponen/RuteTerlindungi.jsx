import { Navigate } from 'react-router-dom'

export default function RuteTerlindungi({ children }) {

    // Mengambil token dari sessionStorage
    const token = sessionStorage.getItem('token')

    // Jika tidak ada token, arahkan ke login
    if (!token) {

        return <Navigate to="/login" replace />

    }

    // Jika ada token, tampilkan halaman
    return children

}
