import type { Metadata } from "next";
import { FeatureBand } from "@/components/feature-band";
import { SectionIntro } from "@/components/section-intro";
import { VisualPanel } from "@/components/visual-panel";
import { BookOpen, Download, Eye, Flower2, HeartPulse, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "Edukacja i warsztaty",
};

const topics = [
  {
    title: "Pszczelarstwo",
    text: "Życie ula, praca pszczelarza, produkty pszczele i rola zapylaczy w przyrodzie.",
    icon: BookOpen,
  },
  {
    title: "Zioła i rośliny",
    text: "Uprawa, właściwości i proste zastosowania ziół w domu, kuchni i naturalnym rękodziele.",
    icon: Flower2,
  },
  {
    title: "Permakultura",
    text: "Naturalne metody uprawy, rabaty przyjazne glebie i ogrody wspierające bioróżnorodność.",
    icon: Leaf,
  },
  {
    title: "Zdrowy styl życia",
    text: "Naturalne produkty, uważność na codzienne wybory i spokojny kontakt z przyrodą.",
    icon: HeartPulse,
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <section className="bg-[#fff8ea]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
          <SectionIntro
            eyebrow="Edukacja i warsztaty"
            title="Uczymy przez działanie, dotyk, zapach i rozmowę."
            lead="Organizujemy spotkania dla szkół, rodzin, seniorów i grup zorganizowanych. Najważniejsze jest doświadczenie: zobaczyć, powąchać, zapytać i spróbować zrozumieć naturę z bliska."
          />
          <VisualPanel
            tone="leaf"
            label="Edukacja w plenerze pomaga zapamiętać więcej niż najpiękniejsza sala lekcyjna."
            image="/gallery/ogrod-maj-18.jpg"
          />
        </div>
      </section>

      <section className="bg-[#fffdf8]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:px-8">
          <div>
            <p className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#4a7830]">
              <span className="inline-block h-px w-6 bg-[rgba(74,120,48,0.38)]" />
              Aktualny program
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#243127]">
              Warsztaty ekologiczne 2026
            </h2>
            <p className="mt-5 text-base leading-8 text-stone-700">
              Grafikę warsztatów możesz przejrzeć od razu na stronie. Jeśli chcesz
              wrócić do niej później albo przekazać ją dalej, pobierz plik PDF.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/documents/warsztaty-ekologiczne-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1e1408] px-4 py-2.5 text-sm font-semibold text-[#f0c060] shadow-sm transition hover:bg-[#2a1f0e]"
              >
                <Eye aria-hidden className="h-4 w-4" />
                Otwórz w nowej karcie
              </a>
              <a
                href="/documents/warsztaty-ekologiczne-2026.pdf"
                download
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(74,120,48,0.28)] bg-white px-4 py-2.5 text-sm font-semibold text-[#315522] shadow-sm transition hover:bg-[#f4efe3]"
              >
                <Download aria-hidden className="h-4 w-4" />
                Pobierz PDF
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[rgba(74,120,48,0.18)] bg-[#f4efe3] shadow-lg">
            <iframe
              src="/documents/warsztaty-ekologiczne-2026.pdf#toolbar=1&navpanes=0"
              title="Warsztaty ekologiczne 2026 - Lawendowa Barć pod Lasem"
              className="h-[520px] w-full bg-white sm:h-[680px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf8]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <FeatureBand key={topic.title} {...topic} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4efe3]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <VisualPanel
            tone="lavender"
            label="Warsztaty plenerowe prowadzą od ogrodu aż do pachnących woreczków i naturalnych produktów."
            image="/gallery/kadry-06.jpg"
          />
          <div>
            <h2 className="text-3xl font-semibold leading-tight text-[#243127]">
              Dla kogo są zajęcia?
            </h2>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              Program dopasowujemy do wieku, pory roku i potrzeb grupy. Inaczej
              opowiadamy przedszkolakom, inaczej młodzieży, a jeszcze inaczej
              dorosłym, którzy chcą założyć własną rabatę przyjazną pszczołom.
            </p>
            <ul className="mt-6 grid gap-3 text-base text-stone-700">
              {["szkoły i przedszkola", "rodziny", "seniorzy", "grupy zorganizowane"].map(
                (item) => (
                  <li key={item} className="rounded-md bg-white px-4 py-3 shadow-sm">
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
