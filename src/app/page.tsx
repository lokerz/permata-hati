import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-light via-white to-pink-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 flex flex-col items-center text-center">
          <Image
            src="/images/logo-permata.png"
            alt="Logo Permata Hati"
            width={200}
            height={55}
            className="mb-6"
          />
          <h1 className="text-3xl md:text-5xl font-bold text-brand-dark leading-tight">
            Permata Hati
          </h1>
          <p className="mt-2 text-lg md:text-xl text-pink-600 font-medium">
            Pusat Layanan Tumbuh Kembang Anak Indonesia
          </p>
          <p className="mt-6 max-w-2xl text-zinc-600 leading-relaxed">
            Menyediakan layanan asesmen psikologis, terapi wicara, terapi sensori integrasi,
            fisioterapi, behavior therapy, serta program kesiapan sekolah bagi anak.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/profil"
              className="px-6 py-3 bg-brand text-white rounded-full font-medium hover:bg-brand-dark transition-colors shadow-md"
            >
              Tentang Kami
            </Link>
            <Link
              href="/berita"
              className="px-6 py-3 border-2 border-pink-300 text-pink-700 rounded-full font-medium hover:bg-pink-50 transition-colors"
            >
              Berita Terbaru
            </Link>
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-zinc-800 mb-12">
            Layanan Kami
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Terapi Wicara", desc: "Membantu anak mengembangkan kemampuan komunikasi dan bahasa." },
              { title: "Terapi Sensori Integrasi", desc: "Melatih respons sensorik anak agar lebih adaptif." },
              { title: "Fisioterapi", desc: "Mendukung perkembangan motorik kasar anak." },
              { title: "Behavior Therapy", desc: "Membentuk perilaku positif dan kemandirian anak." },
              { title: "Asesmen Psikologis", desc: "Evaluasi menyeluruh terhadap perkembangan anak." },
              { title: "Program Kesiapan Sekolah", desc: "Mempersiapkan anak untuk lingkungan belajar formal." },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl border border-brand-light bg-brand-light/50 hover:shadow-md hover:border-pink-200 transition-all"
              >
                <h3 className="font-semibold text-brand mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand to-pink-500 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Hubungi Kami
          </h2>
          <p className="text-white/80 mb-6">
            Konsultasikan tumbuh kembang anak Anda bersama tim profesional kami.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href="tel:+6281299872287"
              className="px-6 py-3 bg-white text-brand rounded-full font-medium hover:bg-brand-light transition-colors"
            >
              +62 812-9987-2287
            </a>
            <a
              href="mailto:admin@permatahatiku.com"
              className="px-6 py-3 border-2 border-white/50 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
            >
              admin@permatahatiku.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
