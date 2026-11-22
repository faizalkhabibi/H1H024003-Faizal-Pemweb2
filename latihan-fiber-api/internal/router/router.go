package router

import (
	"github.com/gofiber/fiber/v3"

	"latihan-fiber-api/internal/handler"
	"latihan-fiber-api/internal/middleware"
)

func Daftarkan(app *fiber.App) {
	api := app.Group("/api")

	// Status API
	api.Get("/status", func(c fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"sukses": true,
			"pesan":  "API Fiber aktif",
		})
	})

	// Route tanpa autentikasi
	api.Post("/auth/registrasi", handler.Registrasi)
	api.Post("/auth/login", handler.Login)

	// Route program studi
	api.Get("/program-studi", handler.DaftarProgramStudi)

	// Route yang memerlukan autentikasi
	terlindungi := api.Group("", middleware.Autentikasi())

	terlindungi.Get("/auth/profil", handler.Profil)
	terlindungi.Post("/auth/segarkan", handler.Segarkan)
	terlindungi.Post("/auth/logout", handler.Logout)

	// Route mahasiswa
	mahasiswa := terlindungi.Group("/mahasiswa")

	// Menampilkan daftar mahasiswa
	mahasiswa.Get("/", handler.DaftarMahasiswa)

	// Mencari mahasiswa berdasarkan NIM
	mahasiswa.Get("/nim/:nim", handler.CariNIM)

	// Daftar mahasiswa yang sudah dihapus (harus sebelum /:id)
	mahasiswa.Get("/terhapus", handler.DaftarMahasiswaTerhapus)

	// Detail mahasiswa berdasarkan ID
	mahasiswa.Get("/:id", handler.DetailMahasiswa)

	// Menambahkan mahasiswa
	mahasiswa.Post(
		"/",
		middleware.HanyaPeran("admin", "dosen"),
		handler.BuatMahasiswa,
	)

	// Memperbarui mahasiswa
	mahasiswa.Put(
		"/:id",
		middleware.HanyaPeran("admin", "dosen"),
		handler.PerbaruiMahasiswa,
	)

	// Menghapus mahasiswa
	mahasiswa.Delete(
		"/:id",
		middleware.HanyaPeran("admin"),
		handler.HapusMahasiswa,
	)

	// Memulihkan mahasiswa yang sudah dihapus
	mahasiswa.Post(
		"/:id/pulihkan",
		middleware.HanyaPeran("admin"),
		handler.PulihkanMahasiswa,
	)

	// Route matakuliah
	matakuliah := api.Group("/matakuliah")

	matakuliah.Get("/", handler.DaftarMataKuliah)
	matakuliah.Post("/", handler.BuatMataKuliah)
	matakuliah.Get("/:id", handler.DetailMataKuliah)
	matakuliah.Put("/:id", handler.PerbaruiMataKuliah)
	matakuliah.Delete("/:id", handler.HapusMataKuliah)
}
