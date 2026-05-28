import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil Perusahaan",
};

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-brand-dark mb-8">
        Profil Perusahaan
      </h1>

      {/* Bidang Usaha */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 border-l-4 border-pink-500 pl-4">
          Bidang Usaha
        </h2>
        <p className="text-zinc-600 leading-relaxed">
          Permata Hati merupakan pusat layanan tumbuh kembang anak yang bergerak di bidang
          kesehatan, pendidikan, dan terapi perkembangan anak. Klinik ini menyediakan layanan
          asesmen psikologis, terapi wicara, terapi sensori integrasi, fisioterapi, behavior
          therapy, serta program kesiapan sekolah bagi anak.
        </p>
      </section>

      {/* Visi */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 border-l-4 border-pink-500 pl-4">
          Visi
        </h2>
        <div className="bg-brand-light rounded-xl p-6 border border-brand-mid">
          <p className="text-zinc-700 leading-relaxed italic">
            &ldquo;Menjadi pusat tumbuh kembang anak yang profesional, terpercaya, dan
            berkualitas tinggi bagi anak-anak, termasuk anak berkebutuhan khusus.&rdquo;
          </p>
        </div>
      </section>

      {/* Misi */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 border-l-4 border-pink-500 pl-4">
          Misi
        </h2>
        <ul className="space-y-3">
          {[
            "Memberikan layanan terapi tumbuh kembang yang profesional dan terukur.",
            "Mendukung optimalisasi perkembangan anak secara holistik.",
            "Memberikan edukasi kepada orang tua mengenai stimulasi dan perkembangan anak.",
            "Menjadi mitra keluarga dalam mendampingi tumbuh kembang anak.",
          ].map((misi, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-zinc-600 leading-relaxed">{misi}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Struktur Organisasi */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-zinc-800 mb-4 border-l-4 border-pink-500 pl-4">
          Struktur Organisasi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { role: "Direktur Klinik", level: "top" },
            { role: "Manajer Operasional", level: "mid" },
            { role: "Psikolog Anak", level: "mid" },
            { role: "Koordinator Terapis", level: "mid" },
            { role: "Terapis (Wicara, Okupasi, Fisioterapi, Behavior)", level: "staff" },
            { role: "Administrasi & Customer Service", level: "staff" },
            { role: "Tim Marketing & Public Relations", level: "staff" },
          ].map((item) => (
            <div
              key={item.role}
              className={`p-4 rounded-lg border ${
                item.level === "top"
                  ? "bg-gradient-to-r from-brand to-pink-500 text-white border-transparent sm:col-span-2 text-center"
                  : item.level === "mid"
                  ? "bg-brand-light text-brand-dark border-brand-mid"
                  : "bg-zinc-50 text-zinc-700 border-zinc-200"
              }`}
            >
              <p className="font-medium">{item.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
