export default function Footer() {
  return (
    <footer className="bg-blue-900 text-blue-100 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Permata Hati</h3>
            <p className="text-sm text-blue-200">
              Pusat Layanan Tumbuh Kembang Anak Indonesia
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Kontak</h4>
            <ul className="text-sm space-y-1 text-blue-200">
              <li>Telepon: +62 812-9987-2287</li>
              <li>Email: admin@permatahatiku.com</li>
              <li>Lokasi: Bekasi, Jawa Barat</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Navigasi</h4>
            <ul className="text-sm space-y-1 text-blue-200">
              <li><a href="/" className="hover:text-pink-300 transition-colors">Beranda</a></li>
              <li><a href="/profil" className="hover:text-pink-300 transition-colors">Profil</a></li>
              <li><a href="/berita" className="hover:text-pink-300 transition-colors">Berita</a></li>
              <li><a href="/galeri" className="hover:text-pink-300 transition-colors">Galeri</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-sm text-blue-300">
          &copy; 2026 Permata Hati. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
