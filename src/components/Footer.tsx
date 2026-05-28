export default function Footer() {
  return (
    <footer className="bg-brand text-white mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-bold mb-3">Permata Hati</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Pusat Layanan Tumbuh Kembang Anak Indonesia
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Kontak</h4>
            <ul className="text-sm space-y-2 text-white/70">
              <li>Telepon: +62 812-9987-2287</li>
              <li>Email: admin@permatahatiku.com</li>
              <li>Lokasi: Bekasi, Jawa Barat</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Navigasi</h4>
            <ul className="text-sm space-y-2 text-white/70">
              <li><a href="/" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="/profil" className="hover:text-white transition-colors">Profil</a></li>
              <li><a href="/berita" className="hover:text-white transition-colors">Berita</a></li>
              <li><a href="/galeri" className="hover:text-white transition-colors">Galeri</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 mt-10 pt-8 text-center text-sm text-white/50">
          &copy; 2026 Permata Hati. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
