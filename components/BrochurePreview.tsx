"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, PDFDocumentLoadingTask } from "pdfjs-dist";
import { ChevronLeft, ChevronRight, Download, Minus, Plus } from "lucide-react";

export default function BrochurePreview({ url }: { url: string }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [number, setNumber] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stopped = false;
    let task: PDFDocumentLoadingTask | undefined;
    async function load() {
      const lib = await import("pdfjs-dist");
      if (stopped) return;
      lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      task = lib.getDocument({ url });
      const document = await task.promise;
      if (!stopped) setPdf(document);
    }
    load().catch(() => { if (!stopped) setFailed(true); });
    return () => {
      stopped = true;
      void task?.destroy();
    };
  }, [url]);

  useEffect(() => {
    if (!pdf) return;
    let stopped = false;
    let cancel: (() => void) | undefined;
    viewer.current?.scrollTo(0, 0);
    pdf.getPage(number).then(page => {
      const el = canvas.current;
      if (!el || stopped) return;
      const viewport = page.getViewport({ scale: 3 });
      el.width = viewport.width;
      el.height = viewport.height;
      const render = page.render({ canvas: el, canvasContext: el.getContext("2d")!, viewport });
      cancel = () => render.cancel();
      return render.promise;
    }).catch(() => { if (!stopped) setFailed(true); });
    return () => { stopped = true; cancel?.(); };
  }, [pdf, number]);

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
          {failed ? <p className="p-8 text-center">Pratinjau tidak tersedia. Gunakan tombol Buka PDF untuk membaca brosur.</p> : !pdf ? (
            <p role="status" className="p-10 text-center">Memuat brosur…</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-x-6 bg-[#10365d] p-2 text-sm font-semibold tabular-nums text-white">
                <div className="flex items-center gap-1">
                  <button className={button} aria-label="Halaman sebelumnya" disabled={number === 1} onClick={() => setNumber(number - 1)}><ChevronLeft size={20} /></button>
                  <span aria-live="polite">{number} / {pdf.numPages}</span>
                  <button className={button} aria-label="Halaman berikutnya" disabled={number === pdf.numPages} onClick={() => setNumber(number + 1)}><ChevronRight size={20} /></button>
                </div>
                <div className="flex items-center gap-1">
                  <button className={button} aria-label="Perkecil" disabled={zoom <= 75} onClick={() => setZoom(zoom - 25)}><Minus size={18} /></button>
                  {zoom}%
                  <button className={button} aria-label="Perbesar" disabled={zoom >= 250} onClick={() => setZoom(zoom + 25)}><Plus size={18} /></button>
                </div>
              </div>
              <div ref={viewer} tabIndex={0} className="max-h-[78svh] overflow-auto p-2 sm:p-5">
                <div className="mx-auto" style={{ width: `min(${zoom}%, ${zoom * 0.5}svh)` }}>
                  <canvas ref={canvas} role="img" aria-label={`Brosur halaman ${number}`}
                    className="mx-auto block w-full bg-white shadow-md" />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
