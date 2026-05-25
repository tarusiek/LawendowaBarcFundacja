import type { Metadata } from "next";
import Image from "next/image";
import { FileCheck2, FileText, Landmark } from "lucide-react";
import { BrickDivider } from "@/components/brick-divider";
import { DocumentCard } from "@/components/document-card";
import { SectionIntro } from "@/components/section-intro";
import { documents, foundation } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Statut i sprawozdania",
};

const formalDetails = [
  { label: "KRS", value: foundation.krs },
  { label: "NIP", value: foundation.nip },
  { label: "REGON", value: foundation.regon },
];

export default function StatuteAndReportsPage() {
  return (
    <>
      <section className="bg-[#f5ede0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-24">
          <SectionIntro
            eyebrow="Statut i sprawozdania"
            title="Dokumenty fundacji w jednym, czytelnym miejscu."
            lead="Tutaj zbieramy statut, sprawozdania oraz materiały formalne związane z działalnością Fundacji Edukacyjnego Centrum Ekologicznego „Lawendowa Barć pod Lasem”."
          />

          <div className="relative min-h-[340px] overflow-hidden rounded-lg border border-[rgba(180,130,60,0.18)] bg-[#1e1408] shadow-xl sm:min-h-[430px]">
            <Image
              src="/documents/documents-desk.jpg"
              alt="Dokumenty i kalkulator na biurku"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,20,8,0.78)] via-[rgba(30,20,8,0.16)] to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-lg p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f0c060]">
                Dane formalne
              </p>
              <dl className="mt-3 grid gap-3 text-sm text-[#fff8ea] sm:grid-cols-3">
                {formalDetails.map((item) => (
                  <div key={item.label} className="rounded-lg bg-[rgba(255,255,255,0.1)] px-3 py-2 backdrop-blur">
                    <dt className="font-semibold text-[#f0c060]">{item.label}</dt>
                    <dd className="mt-1 font-mono">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <BrickDivider />

      <section className="bg-[#fffdf8]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <p className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#c4880a]">
                <span className="inline-block h-px w-6 bg-[rgba(196,136,10,0.4)]" />
                Dokumenty
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#1e1408]">
                Statut, sprawozdania i informacje organizacyjne.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#6a5040]">
                Poniżej znajdziesz aktualne pliki do wglądu i pobrania: statut,
                sprawozdanie, standardy ochrony dzieci oraz politykę prywatności.
              </p>

              <div className="mt-8 grid gap-3 text-sm leading-6 text-[#4a3520]">
                {[
                  { icon: Landmark, text: foundation.fullName },
                  { icon: FileCheck2, text: foundation.address },
                  { icon: FileText, text: "Statut i sprawozdania roczne fundacji" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 rounded-lg bg-[#faf6ef] px-4 py-3">
                    <Icon aria-hidden className="h-5 w-5 shrink-0 text-[#4a7830]" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {documents.map((document) => (
                <DocumentCard key={document.title} {...document} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
