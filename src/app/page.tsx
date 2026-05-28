import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-pink-50 py-24 md:py-36">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-brand/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="relative mx-auto max-w-6xl px-6 flex flex-col items-center text-center">
          <div className="animate-float">
            <Image
              src="/images/logo-permata.png"
              alt="Permata Hati - Pusat Tumbuh Kembang Anak"
              width={364}
              height={100}
              className="mb-8"
              priority
            />
          </div>
          <p className="max-w-2xl text-lg text-zinc-500 leading-relaxed">
            Menyediakan layanan asesmen psikologis, terapi wicara, terapi sensori integrasi,
            fisioterapi, behavior therapy, serta program kesiapan sekolah bagi anak.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/profil"
              className="px-8 py-3.5 bg-brand text-white rounded-full font-medium hover:shadow-lg hover:shadow-brand/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              Tentang Kami
            </Link>
            <Link
              href="/berita"
              className="px-8 py-3.5 border-2 border-pink-200 text-pink-600 rounded-full font-medium hover:bg-pink-50 hover:-translate-y-0.5 transition-all duration-200"
            >
              Berita Terbaru
            </Link>
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-4xl font-bold text-center text-brand mb-4">
            Layanan Kami
          </h2>
          <p className="text-center text-zinc-400 mb-14 max-w-lg mx-auto">
            Berbagai layanan profesional untuk mendukung tumbuh kembang anak Anda
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Terapi Wicara", desc: "Membantu anak mengembangkan kemampuan komunikasi dan bahasa.", icon: "💬" },
              { title: "Terapi Sensori Integrasi", desc: "Melatih respons sensorik anak agar lebih adaptif.", icon: "🧩" },
              { title: "Fisioterapi", desc: "Mendukung perkembangan motorik kasar anak.", icon: "🏃" },
              { title: "Behavior Therapy", desc: "Membentuk perilaku positif dan kemandirian anak.", icon: "🌟" },
              { title: "Asesmen Psikologis", desc: "Evaluasi menyeluruh terhadap perkembangan anak.", icon: "📋" },
              { title: "Program Kesiapan Sekolah", desc: "Mempersiapkan anak untuk lingkungan belajar formal.", icon: "🎓" },
            ].map((item) => (
              <div
                key={item.title}
                className="group p-7 rounded-2xl border border-zinc-100 bg-white hover:shadow-xl hover:shadow-brand/5 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="font-semibold text-zinc-800 mb-2 group-hover:text-brand transition-colors">{item.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pink-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-500 animate-gradient" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Hubungi Kami
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Konsultasikan tumbuh kembang anak Anda bersama tim profesional kami.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+6281299872287"
              className="px-8 py-3.5 bg-white text-pink-600 rounded-full font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              +62 812-9987-2287
            </a>
            <a
              href="mailto:admin@permatahatiku.com"
              className="px-8 py-3.5 border-2 border-white/40 text-white rounded-full font-medium hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              admin@permatahatiku.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
