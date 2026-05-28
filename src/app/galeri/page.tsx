import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Galeri",
};

export default function GaleriPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-brand-dark mb-8">
        Galeri
      </h1>

      {/* Brosur Section */}
      <section className="mb-16">
        <h2 className="text-xl font-bold text-zinc-800 mb-6 border-l-4 border-pink-500 pl-4">
          Brosur
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border border-brand-mid shadow-sm hover:shadow-md transition-shadow">
            <Image
              src="/images/brosur-a.jpeg"
              alt="Brosur Permata Hati - Halaman 1"
              width={600}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-brand-mid shadow-sm hover:shadow-md transition-shadow">
            <Image
              src="/images/brosur-b.jpeg"
              alt="Brosur Permata Hati - Halaman 2"
              width={600}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Foto Kegiatan Section */}
      <section>
        <h2 className="text-xl font-bold text-zinc-800 mb-6 border-l-4 border-pink-500 pl-4">
          Foto Kegiatan Komunikasi Perusahaan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border border-brand-mid shadow-sm hover:shadow-md transition-shadow">
            <Image
              src="/images/kegiatan-a.webp"
              alt="Kegiatan komunikasi perusahaan Permata Hati 1"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
            <div className="p-4 bg-white">
              <p className="text-sm text-zinc-600">Kegiatan komunikasi perusahaan</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden border border-brand-mid shadow-sm hover:shadow-md transition-shadow">
            <Image
              src="/images/kegiatan-b.jpg"
              alt="Kegiatan komunikasi perusahaan Permata Hati 2"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
            <div className="p-4 bg-white">
              <p className="text-sm text-zinc-600">Kegiatan komunikasi perusahaan</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
