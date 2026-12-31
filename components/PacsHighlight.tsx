import Image from "next/image";
import Link from "next/link";
import { Title } from "@radix-ui/react-dialog";
import { ArrowRight, CheckCircle2, CirclePlay } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import RevealSection from "@/components/RevealSection";

export default function PacsHighlight() {
  return (
    <section aria-labelledby="pacs-heading" className="bg-gradient-to-br from-[#071f40] via-[#0c3868] to-[#007f79] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.15fr] lg:px-12 lg:py-24">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-bold tracking-widest text-teal-200">
            <Image src="/pacs/logo.png" alt="" width={72} height={72} className="h-16 w-16 rounded-xl bg-white sm:h-[72px] sm:w-[72px]" /> ARIYAN PACS
          </p>
          <h2 id="pacs-heading" className="text-4xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.12]">
            Satu Sistem untuk <span className="text-teal-200">Seluruh Alur Radiologi.</span>
          </h2>
          <p className="mt-5 leading-7 text-blue-50">
            Dari permintaan pemeriksaan hingga distribusi hasil, ARIYAN PACS menyatukan RIS dan PACS dalam satu aplikasi berbasis web.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            {["Berbasis web", "Integrasi SATUSEHAT", "Terhubung SIMRS"].map(item => (
              <li key={item} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-teal-300" />{item}</li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 font-bold">
            <Link href="/services/pacs" className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-3 text-blue-950 transition hover:bg-teal-200">
              Pelajari Selengkapnya <ArrowRight size={18} />
            </Link>
            <Dialog>
              <DialogTrigger className="inline-flex items-center gap-2 py-3 hover:text-teal-200">
                <CirclePlay size={23} /> Video Demo
              </DialogTrigger>
              <DialogContent aria-describedby={undefined} className="w-[94vw] max-w-5xl overflow-hidden rounded-2xl p-0">
                <Title className="px-6 py-5 text-left font-bold text-blue-950">Video Demo ARIYAN PACS</Title>
                <video controls playsInline autoPlay aria-label="Demo ARIYAN PACS" src="/pacs/demo.mp4"
                  className="block aspect-video max-h-[75svh] w-full bg-black object-contain" />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <RevealSection>
          <figure className="overflow-hidden rounded-2xl border border-white/20 bg-[#081520] shadow-2xl">
            <figcaption className="flex items-center gap-3 px-5 py-4 text-sm font-semibold text-blue-50">
              <span className="h-2 w-2 rounded-full bg-teal-300" /> DICOM Viewer
              <span className="ml-auto text-xs font-normal text-teal-200">MPR · MIP · 3D</span>
            </figcaption>
            <Image src="/pacs/viewer.webp" width={1878} height={618} sizes="(min-width: 1024px) 600px, 95vw" className="w-full" alt="Tampilan CT dari tiga bidang dan rekonstruksi 3D di ARIYAN PACS" />
          </figure>
        </RevealSection>
      </div>
    </section>
  );
}
