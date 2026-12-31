import BrochurePreview from "@/components/BrochurePreview";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import PacsWorkflow from "@/components/PacsWorkflow";

const description = "ARIYAN PACS menyatukan RIS dan PACS dalam satu aplikasi web untuk mengelola order, gambar DICOM, ekspertise, dan distribusi hasil radiologi.";

export const metadata = {
  title: "ARIYAN PACS | PT Ariyan Medika Utama",
  description,
};

function ProductMedia() {
  const folder = join(process.cwd(), "public", "pacs");
  const brochure = ["Brosur.pdf", "brosur.pdf"].find(name => existsSync(join(folder, name)));
  const video = existsSync(join(folder, "demo.mp4"));

  return (
    <>
      {video && (
        <section id="demo" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-12 sm:py-16">
          <h2 className="mb-7 px-5 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
            Demo <span className="text-teal-700">ARIYAN PACS</span>
          </h2>
          <video controls playsInline preload="metadata" aria-label="Demo ARIYAN PACS"
            className="block aspect-video w-full rounded-2xl bg-black object-contain shadow-xl" src="/pacs/demo.mp4#t=0.1" />
        </section>
      )}
      {brochure && <BrochurePreview url={`/pacs/${brochure}`} />}
    </>
  );
}

const details = [
  ["Integrasi SIMRS dan SATUSEHAT", "Order dan hasil terhubung ke SIMRS melalui REST API dengan notifikasi webhook. Tim dapat memantau status pengiriman gambar ke SATUSEHAT."],
  ["Waktu layanan dan nilai kritis", "Pantau target waktu layanan (TAT) untuk kasus CITO dan rutin per petugas dan dokter. Untuk nilai kritis, sistem mencatat penerima, waktu penyampaian, dan konfirmasi baca ulang (read-back)."],
  ["Dosis radiasi, audit, dan cadangan", "Nilai paparan diverifikasi untuk setiap pemeriksaan. Sistem mencatat jejak tindakan dan mendukung pencadangan basis data."],
  ["Akun dan hak akses", "Setiap pengguna memiliki akun sendiri. Rumah sakit dapat mengatur izin untuk melihat data dan melakukan tindakan berdasarkan peran dan menu."],
  ["Modul AI opsional", "Auto CTR dan skrining TB tersedia sebagai alat bantu. Hasilnya tidak menggantikan diagnosis dokter."],
];

export default function PacsPage() {
  return (
    <div className="bg-white text-[#103459]">
      <section className="bg-gradient-to-br from-[#09294e] via-[#0b4381] to-teal-700 px-5 pb-16 pt-28 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/pacs/logo.png" width={72} height={72} alt="" className="rounded-xl" />
              <h1 className="text-2xl font-extrabold tracking-tight">ARIYAN PACS</h1>
            </div>
            <p className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Radiologi tertata, <span className="text-teal-200">dari order sampai hasil</span></p>
            <p className="mt-5 text-lg leading-8 text-blue-50">{description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6 font-bold">
              <a href="#alur" className="rounded-full bg-teal-300 px-6 py-3 text-blue-950 hover:bg-teal-200">Jelajahi alur kerja</a>
              <a href="#demo" className="hover:underline">Video Demo ↓</a>
            </div>
          </div>
          <Image src="/pacs/screen.webp" width={1191} height={837} priority alt="Gambar rontgen dan kolom ekspertise di ARIYAN PACS" className="w-full rounded-2xl shadow-xl" />
        </div>
      </section>
      <PacsWorkflow />
      <section className="bg-[#091f38] px-5 py-14 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">Baca gambar DICOM langsung di browser</h2>
          <p className="mt-3 text-slate-200">Buka gambar tanpa instalasi. Gunakan mode gelap saat bekerja di ruang baca yang redup.</p>
          <a href="/pacs/viewer.webp" target="_blank" rel="noopener noreferrer" className="mt-7 block">
            <Image src="/pacs/viewer.webp" width={1878} height={618} alt="Potongan CT dan rekonstruksi 3D di viewer DICOM" className="w-full rounded-2xl" />
            <span className="mt-2 block text-sm text-teal-200">Buka gambar ukuran penuh ↗</span>
          </a>
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div><h3 className="text-xl font-bold">MPR, MIP, dan 3D</h3><p className="mt-2 text-slate-200">Lihat gambar dari berbagai bidang dengan preset tulang, pembuluh darah, jantung, dan paru.</p></div>
            <div><h3 className="text-xl font-bold">Pengukuran</h3><p className="mt-2 text-slate-200">Ukur panjang, sudut, sudut Cobb, luas area, dan CTR dengan dukungan kalibrasi.</p></div>
          </div>
          <p className="mt-7 text-sm text-slate-300">Cuplikan aplikasi dari brosur menggunakan data pasien dan rumah sakit fiktif.</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 pt-16">
        <h2 className="mb-6 text-3xl font-bold">Fitur untuk rumah sakit</h2>
        {details.map(([name, text]) => (
          <details key={name} className="group border-b border-slate-200">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold hover:text-teal-700">
              {name}<span aria-hidden className="text-2xl text-teal-700 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-3xl pb-6 leading-7 text-slate-600">{text}</p>
          </details>
        ))}
        <p className="mt-5 text-sm text-slate-600">Ketersediaan fitur bergantung pada paket dan konfigurasi.</p>
      </section>
      <ProductMedia />
      <section className="bg-[#103459] px-5 py-14 text-center text-white">
        <h2 className="text-3xl font-bold">Jadwalkan demo ARIYAN PACS</h2>
        <a href="https://wa.me/6285719906608?text=Halo%2C%20saya%20ingin%20menjadwalkan%20demo%20ARIYAN%20PACS." className="mt-6 inline-block rounded-full bg-teal-300 px-6 py-3 font-bold text-blue-950">Hubungi via WhatsApp</a>
      </section>
    </div>
  );
}
