import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Galeri",
};

export default function GaleriPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h1 className="text-3xl md:text-5xl font-bold text-brand mb-12">
        Galeri
      </h1>

      {/* Brosur Section */}
      <section className="mb-20">
        <h2 className="text-xl font-bold text-zinc-800 mb-8 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Brosur
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <Image
              src="/images/brosur-a.jpeg"
              alt="Brosur Permata Hati - Halaman 1"
              width={600}
              height={800}
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
          <div className="group rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <Image
              src="/images/brosur-b.jpeg"
              alt="Brosur Permata Hati - Halaman 2"
              width={600}
              height={800}
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>
      </section>

      {/* Foto Kegiatan Section */}
      <section>
        <h2 className="text-xl font-bold text-zinc-800 mb-8 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Foto Kegiatan Komunikasi Perusahaan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <Image
              src="/images/kegiatan-a.webp"
              alt="Kegiatan komunikasi perusahaan Permata Hati 1"
              width={600}
              height={400}
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <div className="p-5 bg-white">
              <p className="text-sm text-zinc-500">Kegiatan komunikasi perusahaan</p>
            </div>
          </div>
          <div className="group rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <Image
              src="/images/kegiatan-b.jpg"
              alt="Kegiatan komunikasi perusahaan Permata Hati 2"
              width={600}
              height={400}
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <div className="p-5 bg-white">
              <p className="text-sm text-zinc-500">Kegiatan komunikasi perusahaan</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
