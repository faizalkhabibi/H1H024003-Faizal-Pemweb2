import {
    BrowserRouter,
    Route,
    Routes,
    Navigate
} from 'react-router-dom'

import Login from './halaman/Login'

import DaftarMahasiswa from './halaman/DaftarMahasiswa'

import RuteTerlindungi from './komponen/RuteTerlindungi'

export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Halaman awal */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/mahasiswa"
                            replace
                        />
                    }
                />

                {/* Halaman Login */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Halaman mahasiswa yang dilindungi */}

                <Route
                    path="/mahasiswa"
                    element={

                        <RuteTerlindungi>

                            <DaftarMahasiswa />

                        </RuteTerlindungi>

                    }
                />

            </Routes>

        </BrowserRouter>

    )

}
