"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Download, Minus, Plus } from "lucide-react";

export default function BrochurePreview({ url }: { url: string }) {
  const pages = ["/pacs/brosur-1.webp", "/pacs/brosur-2.webp"];
  const [number, setNumber] = useState(1);
  const [zoom, setZoom] = useState(100);
  const viewer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    viewer.current?.scrollTo(0, 0);
  }, [number]);
  const button = "rounded-full p-2 hover:bg-white/15 disabled:opacity-30";
  return (
    <section className="bg-slate-50 px-3 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#12345a]">Brosur ARIYAN PACS</h2>
          <div className="flex items-center gap-5 text-sm font-bold">
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">Buka PDF</a>
            <a href={url} download="ARIYAN-PACS.pdf" className="flex items-center gap-2 rounded-full bg-teal-700 px-5 py-3 text-white hover:bg-teal-800"><Download size={17} /> Unduh PDF</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
              <div className="flex flex-wrap items-center justify-center gap-x-6 bg-[#10365d] p-2 text-sm font-semibold tabular-nums text-white">
                <div className="flex items-center gap-1">
                  <button className={button} aria-label="Halaman sebelumnya" disabled={number === 1} onClick={() => setNumber(number - 1)}><ChevronLeft size={20} /></button>
                  <span aria-live="polite">{number} / {pages.length}</span>
                  <button className={button} aria-label="Halaman berikutnya" disabled={number === pages.length} onClick={() => setNumber(number + 1)}><ChevronRight size={20} /></button>
                </div>
                <div className="flex items-center gap-1">
                  <button className={button} aria-label="Perkecil" disabled={zoom <= 75} onClick={() => setZoom(zoom - 25)}><Minus size={18} /></button>
                  {zoom}%
                  <button className={button} aria-label="Perbesar" disabled={zoom >= 250} onClick={() => setZoom(zoom + 25)}><Plus size={18} /></button>
                </div>
              </div>
              <div ref={viewer} tabIndex={0} className="max-h-[78svh] overflow-auto p-2 sm:p-5">
                <div className="mx-auto" style={{ width: `min(${zoom}%, ${zoom * 0.5}svh)` }}>
                  <Image key={number} src={pages[number - 1]} unoptimized width={1697} height={2400}
                    alt={number === 1 ? "Brosur ARIYAN PACS, alur kerja dan kelebihan aplikasi" : "Brosur ARIYAN PACS, fitur DICOM dan integrasi rumah sakit"}
                    className="block h-auto w-full bg-white shadow-md" />
                </div>
              </div>
        </div>
      </div>
    </section>
  );
}
