import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Permata Hati – Pusat Layanan Tumbuh Kembang Anak",
    template: "%s | Permata Hati",
  },
  description:
    "Permata Hati adalah pusat layanan tumbuh kembang anak yang menyediakan terapi wicara, terapi sensori integrasi, fisioterapi, dan asesmen psikologis di Bekasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-white text-zinc-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
