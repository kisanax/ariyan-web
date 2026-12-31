"use client";

import { useState } from "react";
import Image from "next/image";
import { ClipboardList, ScanLine, Database, Eye, Send } from "lucide-react";

const steps = [
  { name: "Order", icon: ClipboardList, title: "Terima permintaan pemeriksaan", text: "Order masuk dari SIMRS atau diinput manual. Kasus CITO berada di urutan teratas dan waktu tunggu setiap pasien terlihat.", image: "queue", caption: "Antrean dengan prioritas CITO" },
  { name: "Pemeriksaan", icon: ScanLine, title: "Panggil data pasien dari alat", text: "Modality Worklist mengirim data pasien ke alat sehingga petugas tidak perlu mengetik ulang. Modalitas mencakup CT, MRI, rontgen, USG, angiografi, dan panoramik.", image: "screen", caption: "Contoh hasil pemeriksaan rontgen" },
  { name: "Gambar", icon: Database, title: "Simpan gambar DICOM di PACS", text: "Buka gambar langsung di browser tanpa instalasi. Dokter dapat melihat gambar, riwayat, dan laporan dalam satu halaman, lalu beralih ke pasien berikutnya tanpa kembali ke daftar kerja.", image: "dark", caption: "Mode gelap untuk ruang baca bercahaya redup" },
  { name: "Pembacaan", icon: Eye, title: "Tulis laporan di samping gambar", text: "Dokter dapat menggunakan templat untuk menulis ekspertise. Rumah sakit dapat mengatur kop, kolom data pasien, tanda tangan, dan kode QR pada laporan PDF. Saat laporan diverifikasi, sistem menyertakan kode QR.", image: "report", caption: "Contoh format laporan PDF rumah sakit" },
  { name: "Distribusi", icon: Send, title: "Kirim hasil ke pasien dan rumah sakit", text: "Bagikan tautan PDF melalui WhatsApp dengan masa berlaku yang bisa diatur. Pasien membukanya dengan nomor rekam medis. Hasil juga dapat dikirim ke SIMRS dan status pengiriman gambar ke SATUSEHAT dapat dipantau.", image: "wa", caption: "Pengiriman tautan hasil lewat WhatsApp" },
];

export default function PacsWorkflow() {
  const [index, select] = useState(0);
  const step = steps[index];
  return (
    <section id="alur" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Dari order sampai hasil</h2>
      <p className="mt-3 text-slate-600">Pilih tahap untuk melihat alur kerja tim radiologi.</p>
      <div className="my-7 flex flex-wrap gap-2">
        {steps.map(({ name, icon: Icon }, i) => (
          <button key={name} aria-pressed={i === index} onClick={() => select(i)}
            className="flex grow items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-4 text-sm font-bold hover:bg-teal-50 aria-pressed:bg-[#084e94] aria-pressed:text-white">
            <Icon size={18} />{i + 1}. {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="grid items-center gap-7 rounded-3xl bg-[#edf5fa] p-6 sm:p-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Tahap 0{index + 1} / 05</p>
          <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{step.title}</h3>
          <p className="mt-4 leading-7 text-slate-700">{step.text}</p>
          <button className="mt-6 font-bold text-blue-800 hover:underline" onClick={() => select((index + 1) % steps.length)}>
            {index === 4 ? "Kembali ke order" : "Lanjut ke " + steps[index + 1].name.toLowerCase()} →
          </button>
        </div>
        <figure>
          <div className="relative h-60 sm:h-72">
            <Image fill src={`/pacs/${step.image}.webp`} alt={step.caption} sizes="450px" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-center text-sm text-slate-600">{step.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
