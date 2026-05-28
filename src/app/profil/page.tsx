import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil Perusahaan",
};

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <h1 className="text-3xl md:text-5xl font-bold text-brand mb-12">
        Profil Perusahaan
      </h1>

      {/* Bidang Usaha */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Bidang Usaha
        </h2>
        <p className="text-zinc-500 leading-relaxed text-lg">
          Permata Hati merupakan pusat layanan tumbuh kembang anak yang bergerak di bidang
          kesehatan, pendidikan, dan terapi perkembangan anak. Klinik ini menyediakan layanan
          asesmen psikologis, terapi wicara, terapi sensori integrasi, fisioterapi, behavior
          therapy, serta program kesiapan sekolah bagi anak.
        </p>
      </section>

      {/* Visi */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Visi
        </h2>
        <div className="bg-gradient-to-br from-brand-light to-white rounded-2xl p-8 border border-brand-mid/50">
          <p className="text-zinc-700 leading-relaxed text-lg italic">
            &ldquo;Menjadi pusat tumbuh kembang anak yang profesional, terpercaya, dan
            berkualitas tinggi bagi anak-anak, termasuk anak berkebutuhan khusus.&rdquo;
          </p>
        </div>
      </section>

      {/* Misi */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-zinc-800 mb-6 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Misi
        </h2>
        <div className="space-y-4">
          {[
            "Memberikan layanan terapi tumbuh kembang yang profesional dan terukur.",
            "Mendukung optimalisasi perkembangan anak secara holistik.",
            "Memberikan edukasi kepada orang tua mengenai stimulasi dan perkembangan anak.",
            "Menjadi mitra keluarga dalam mendampingi tumbuh kembang anak.",
          ].map((misi, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-light/50 transition-colors">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              <span className="text-zinc-600 leading-relaxed pt-1">{misi}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-zinc-800 mb-6 flex items-center gap-3">
          <span className="w-1.5 h-7 bg-pink-400 rounded-full" />
          Struktur Organisasi
        </h2>
        <div className="flex flex-col items-center gap-4">
          {/* Direktur */}
          <div className="w-full max-w-xs p-5 rounded-2xl bg-brand text-white text-center font-semibold shadow-lg shadow-brand/20">
            Direktur Klinik
          </div>
          <div className="w-px h-8 bg-brand-mid" />

          {/* Semua di bawah Direktur */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Manajer Operasional",
              "Psikolog Anak",
              "Koordinator Terapis",
              "Terapis (Wicara, Okupasi, Fisioterapi, Behavior)",
              "Administrasi & Customer Service",
              "Tim Marketing & Public Relations",
            ].map((role) => (
              <div key={role} className="p-4 rounded-xl bg-white border border-zinc-100 text-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <p className="font-medium text-zinc-600 text-sm">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
