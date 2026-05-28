import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Berita",
};

export default function BeritaPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <h1 className="text-3xl md:text-5xl font-bold text-brand mb-12">
        Berita
      </h1>

      {/* Article */}
      <article className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="bg-gradient-to-r from-brand to-pink-400 p-8 md:p-10 text-white animate-gradient">
          <span className="text-xs font-medium bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
            Press Release
          </span>
          <h2 className="mt-5 text-xl md:text-2xl font-bold leading-tight">
            Permata Hati Hadirkan Program &ldquo;Gajian Sale&rdquo; untuk Dukung Akses Terapi
            Tumbuh Kembang Anak
          </h2>
          <p className="mt-3 text-sm text-white/70">Bekasi, 2 Mei 2026</p>
        </div>

        <div className="p-8 md:p-10 space-y-5 text-zinc-500 leading-relaxed">
          <p>
            Permata Hati – Pusat Layanan Tumbuh Kembang Anak Indonesia, pusat layanan tumbuh
            kembang anak di Bekasi, menghadirkan program promosi bertajuk
            &ldquo;Gajian Sale&rdquo; sebagai bentuk komitmen perusahaan dalam mendukung akses
            layanan terapi anak yang lebih terjangkau bagi keluarga Indonesia. Program ini
            berlaku setiap tanggal 26 hingga tanggal 1 setiap bulannya bagi orang tua yang
            melakukan pembayaran layanan terapi selama periode promosi.
          </p>

          <p>
            Program promosi tersebut dilaksanakan di pusat layanan Permata Hati yang berlokasi
            di Bekasi, Jawa Barat, dan ditujukan kepada seluruh peserta terapi aktif maupun
            calon peserta baru.
          </p>

          <p>
            Menurut pihak manajemen Permata Hati, program ini bertujuan membantu orang tua
            dalam memperoleh layanan terapi berkualitas dengan biaya yang lebih efisien,
            khususnya pada momentum periode gajian.
          </p>

          <blockquote className="border-l-4 border-pink-300 pl-6 py-4 bg-pink-50/50 rounded-r-2xl italic text-zinc-600">
            &ldquo;Kami memahami bahwa terapi tumbuh kembang merupakan proses berkelanjutan
            yang membutuhkan komitmen jangka panjang. Melalui program Gajian Sale, kami ingin
            memberikan kemudahan bagi keluarga agar anak tetap mendapatkan intervensi yang
            optimal.&rdquo;
            <span className="block mt-3 text-sm not-italic text-zinc-400">
              — Perwakilan Manajemen Permata Hati
            </span>
          </blockquote>

          <p>
            Selain melalui promosi langsung di pusat layanan, program ini juga dikomunikasikan
            melalui media digital seperti WhatsApp, media sosial, dan komunitas internal orang
            tua murid, sehingga informasi dapat tersampaikan secara cepat dan efektif.
          </p>

          <p>
            Permata Hati terus berkomitmen menjadi mitra keluarga dalam mendukung perkembangan
            anak melalui layanan terapi yang profesional, sistematis, dan berkesinambungan.
          </p>

          <div className="mt-10 pt-8 border-t border-zinc-100">
            <h3 className="font-semibold text-zinc-700 mb-3">Kontak Media</h3>
            <p className="text-sm text-zinc-400">
              Permata Hati – Pusat Layanan Tumbuh Kembang Anak<br />
              Bekasi, Jawa Barat<br />
              Telepon: +62 812-9987-2287<br />
              Email: admin@permatahatiku.com
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
