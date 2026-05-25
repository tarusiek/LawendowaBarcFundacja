import type { Metadata } from "next";
import Image from "next/image";
import { BrickDivider } from "@/components/brick-divider";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = {
  title: "Galeria",
};

type Photo = { src: string; alt: string };

const dron: Photo[] = [
  { src: "/gallery/dron-01.jpg", alt: "Widok z drona na pasiekę i ogród" },
  { src: "/gallery/dron-02.jpg", alt: "Okolice Chajczyn z lotu ptaka" },
  { src: "/gallery/dron-03.jpg", alt: "Las i zabudowania fundacji z góry" },
  { src: "/gallery/dron-04.jpg", alt: "Zielone tereny fundacji z drona" },
  { src: "/gallery/dron-05.jpg", alt: "Teren pasieki widziany z powietrza" },
  { src: "/gallery/dron-06.jpg", alt: "Okrągły widok na ogród i las" },
  { src: "/gallery/dron-07.jpg", alt: "Lot dronem nad ogrodem" },
  { src: "/gallery/dron-08.jpg", alt: "Panorama z drona na okolicę fundacji" },
];

const pasieka: Photo[] = [
  { src: "/gallery/pasieka-01.jpg", alt: "Praca przy ulach w pasiece" },
  { src: "/gallery/pasieka-02.jpg", alt: "Pszczelarz przy ramce z plastrem" },
  { src: "/gallery/pasieka-03.jpg", alt: "Otwieranie ula podczas przeglądu" },
  { src: "/gallery/pasieka-04.jpg", alt: "Ule ustawione przy lesie" },
  { src: "/gallery/pasieka-05.jpg", alt: "Rodzina pszczela na ramce" },
  { src: "/gallery/pasieka-06.jpg", alt: "Plastry z miodem w ulu" },
  { src: "/gallery/pasieka-07.jpg", alt: "Pszczelarz w stroju ochronnym" },
  { src: "/gallery/pasieka-08.jpg", alt: "Ramka z woskiem i pszczołami" },
  { src: "/gallery/pasieka-09.jpg", alt: "Pszczoły przy wlocie do ula" },
  { src: "/gallery/pasieka-10.jpg", alt: "Kolorowe ule w pasiece" },
  { src: "/gallery/pasieka-11.jpg", alt: "Praca z ramką przy pasiece" },
  { src: "/gallery/pasieka-12.jpg", alt: "Plaster miodu z pszczołami" },
  { src: "/gallery/pasieka-13.jpg", alt: "Przegląd ula latem" },
  { src: "/gallery/pasieka-14.jpg", alt: "Pszczelarz przy pasiece" },
  { src: "/gallery/pasieka-15.jpg", alt: "Widok na rząd uli" },
  { src: "/gallery/pasieka-16.jpg", alt: "Szczegóły pracy pszczelarza" },
  { src: "/gallery/mistrz.jpg",     alt: "Doświadczony pszczelarz przy ulu" },
  { src: "/gallery/pszczoly.jpg",   alt: "Pszczoły pracujące w ogrodzie" },
  { src: "/gallery/miod-01.jpg",    alt: "Słoiki z naturalnym miodem" },
  { src: "/gallery/miod-02.jpg",    alt: "Złoty miód i produkty pszczele" },
];

const ogrod: Photo[] = [
  { src: "/gallery/ogrod-wiosna-01.jpg",    alt: "Ogród wiosną — pierwsze kwitnienie" },
  { src: "/gallery/ogrod-wiosna-02.jpg",    alt: "Wiosenne rabaty w ogrodzie" },
  { src: "/gallery/ogrod-wiosna-03.jpg",    alt: "Rośliny budzące się po zimie" },
  { src: "/gallery/ogrod-maj-01.jpg",       alt: "Ogród w maju — bujna zieleń" },
  { src: "/gallery/ogrod-maj-02.jpg",       alt: "Kwiaty miododajne w maju" },
  { src: "/gallery/ogrod-maj-03.jpg",       alt: "Rabaty przed latem" },
  { src: "/gallery/ogrod-maj-04.jpg",       alt: "Kwitnące rośliny w ogrodzie" },
  { src: "/gallery/ogrod-maj-05.jpg",       alt: "Zielony ogród w maju" },
  { src: "/gallery/ogrod-maj-06.jpg",       alt: "Ścieżki między rabatami" },
  { src: "/gallery/ogrod-maj-07.jpg",       alt: "Rośliny zielarskie w pełni wzrostu" },
  { src: "/gallery/ogrod-maj-08.jpg",       alt: "Ogród permakulturowy w sezonie" },
  { src: "/gallery/ogrod-maj-09.jpg",       alt: "Kwiaty i zioła — maj" },
  { src: "/gallery/ogrod-maj-10.jpg",       alt: "Naturalna rabata w ogrodzie" },
  { src: "/gallery/ogrod-maj-11.jpg",       alt: "Kwitnący ogród fundacji" },
  { src: "/gallery/ogrod-maj-12.jpg",       alt: "Rośliny miododajne w maju" },
  { src: "/gallery/ogrod-maj-13.jpg",       alt: "Ogród otoczony zielenią" },
  { src: "/gallery/ogrod-maj-14.jpg",       alt: "Kwitnienie wczesnym latem" },
  { src: "/gallery/ogrod-maj-15.jpg",       alt: "Barwne kwiaty w maju" },
  { src: "/gallery/ogrod-maj-16.jpg",       alt: "Detal z ogrodu permakulturowego" },
  { src: "/gallery/ogrod-maj-17.jpg",       alt: "Kwiat z bliska" },
  { src: "/gallery/ogrod-maj-18.jpg",       alt: "Roślinność przy ścieżce" },
  { src: "/gallery/ogrod-maj-19.jpg",       alt: "Ogród w pełni sezonu" },
  { src: "/gallery/ogrod-maj-20.jpg",       alt: "Zioła i warzywa w maju" },
  { src: "/gallery/ogrod-maj-21.jpg",       alt: "Wiosenny ogród" },
  { src: "/gallery/ogrod-maj-22.jpg",       alt: "Kwiaty w słońcu" },
  { src: "/gallery/ogrod-maj-23.jpg",       alt: "Rabata z roślinami miododajnymi" },
  { src: "/gallery/ogrod-maj-24.jpg",       alt: "Zielona przestrzeń ogrodu" },
  { src: "/gallery/ogrod-czerwiec-01.jpg",  alt: "Ogród w czerwcu" },
  { src: "/gallery/ogrod-czerwiec-02.jpg",  alt: "Kwitnące rośliny — czerwiec" },
  { src: "/gallery/ogrod-czerwiec-03.jpg",  alt: "Lato w ogrodzie" },
  { src: "/gallery/ogrod-czerwiec-04.jpg",  alt: "Rabata w pełni lata" },
  { src: "/gallery/ogrod-czerwiec-05.jpg",  alt: "Detal z ogrodu — czerwiec" },
  { src: "/gallery/ogrod-czerwiec-06.jpg",  alt: "Zioła i kwiaty latem" },
  { src: "/gallery/ogrod-czerwiec-07.jpg",  alt: "Ogród o wschodzie słońca" },
  { src: "/gallery/ogrod-czerwiec-08.jpg",  alt: "Letnie kwitnienie" },
  { src: "/gallery/ogrod-czerwiec-09.jpg",  alt: "Barwne kwiaty latem" },
  { src: "/gallery/ogrod-czerwiec-10.jpg",  alt: "Rośliny przyjazne zapylaczom" },
  { src: "/gallery/ogrod-czerwiec-11.jpg",  alt: "Kwitnące zioła w czerwcu" },
  { src: "/gallery/ogrod-czerwiec-12.jpg",  alt: "Ogród przy budynku fundacji" },
  { src: "/gallery/ogrod-czerwiec-13.jpg",  alt: "Zapylacze w ogrodzie" },
  { src: "/gallery/ogrod-czerwiec-14.jpg",  alt: "Naturalna rabata latem" },
  { src: "/gallery/ogrod-czerwiec-15.jpg",  alt: "Bogactwo ogrodu w czerwcu" },
  { src: "/gallery/ogrod-2022-01.jpg",      alt: "Ogród w sezonie 2022" },
  { src: "/gallery/ogrod-2022-02.jpg",      alt: "Kwitnienie 2022" },
  { src: "/gallery/ogrod-2022-03.jpg",      alt: "Rabata w 2022 roku" },
  { src: "/gallery/ogrod-2022-04.jpg",      alt: "Ogród fundacji, 2022" },
  { src: "/gallery/ogrod-01.jpg",           alt: "Ogród fundacji — widok ogólny" },
  { src: "/gallery/ogrod-02.jpg",           alt: "Zielony ogród przy lesie" },
  { src: "/gallery/ogrod-03.jpg",           alt: "Rośliny permakulturowe" },
  { src: "/gallery/ogrod-04.jpg",           alt: "Kwiaty w ogrodzie" },
  { src: "/gallery/ogrod-05.jpg",           alt: "Ogród latem" },
  { src: "/gallery/ogrod-06.jpg",           alt: "Rabata z ziołami" },
  { src: "/gallery/ogrod-07.jpg",           alt: "Przestrzeń ogrodu" },
  { src: "/gallery/ogrod-08.jpg",           alt: "Detal z ogrodu" },
  { src: "/gallery/ogrod-09.jpg",           alt: "Ścieżka w ogrodzie" },
  { src: "/gallery/ogrod-10.jpg",           alt: "Rośliny ogrodowe" },
  { src: "/gallery/ogrod-11.jpg",           alt: "Ogród ekologiczny" },
  { src: "/gallery/ogrod-12.jpg",           alt: "Kwitnące rabaty" },
];

const warsztaty: Photo[] = [
  { src: "/gallery/joga-01.jpg",  alt: "Zajęcia plenerowe w ogrodzie" },
  { src: "/gallery/joga-02.jpg",  alt: "Uczestnicy warsztatów na świeżym powietrzu" },
  { src: "/gallery/joga-03.jpg",  alt: "Ćwiczenia w ogrodzie przy fundacji" },
  { src: "/gallery/joga-04.jpg",  alt: "Warsztaty plenerowe na trawie" },
  { src: "/gallery/joga-05.jpg",  alt: "Zajęcia w naturze — skupienie" },
  { src: "/gallery/joga-06.jpg",  alt: "Kontakt z przyrodą podczas zajęć" },
  { src: "/gallery/joga-07.jpg",  alt: "Plenerowe warsztaty w słońcu" },
  { src: "/gallery/joga-08.jpg",  alt: "Uczestnicy podczas ćwiczeń" },
  { src: "/gallery/joga-09.jpg",  alt: "Zajęcia przy ogrodzie fundacji" },
  { src: "/gallery/joga-10.jpg",  alt: "Warsztaty grupowe na łące" },
  { src: "/gallery/joga-11.jpg",  alt: "Ruch i oddech w plenerze" },
  { src: "/gallery/joga-12.jpg",  alt: "Chwila spokoju w ogrodzie" },
  { src: "/gallery/joga-13.jpg",  alt: "Uważność w naturze" },
  { src: "/gallery/joga-14.jpg",  alt: "Plenerowe zajęcia grupowe" },
  { src: "/gallery/joga-15.jpg",  alt: "Warsztaty na trawie przy lesie" },
  { src: "/gallery/joga-16.jpg",  alt: "Uczestnicy warsztatów w ogrodzie" },
  { src: "/gallery/joga-17.jpg",  alt: "Spotkanie z naturą" },
  { src: "/gallery/joga-18.jpg",  alt: "Grupowe zajęcia plenerowe" },
];

const chwile: Photo[] = [
  { src: "/gallery/chalupa.jpg",    alt: "Budynek fundacji — stara chałupa" },
  { src: "/gallery/tablice.jpg",    alt: "Tablice edukacyjne przy ścieżce" },
  { src: "/gallery/sklep.jpg",      alt: "Stoisko z produktami fundacji" },
  { src: "/gallery/kortez.jpg",     alt: "Wydarzenie kulturalne przy fundacji" },
  { src: "/gallery/kozielowie.jpg", alt: "Goście fundacji" },
  { src: "/gallery/ela.jpg",        alt: "Spotkanie przy fundacji" },
  { src: "/gallery/eryk-01.jpg",    alt: "Chwile z życia fundacji" },
  { src: "/gallery/eryk-02.jpg",    alt: "Przy pasiece" },
  { src: "/gallery/eryk-03.jpg",    alt: "Praca w ogrodzie" },
  { src: "/gallery/pizza-2.jpg",    alt: "Wspólne gotowanie" },
  { src: "/gallery/kadry-01.jpg",   alt: "Kadr z fundacji" },
  { src: "/gallery/kadry-02.jpg",   alt: "Kadr z ogrodu" },
  { src: "/gallery/kadry-03.jpg",   alt: "Kadr z pasieki" },
  { src: "/gallery/kadry-04.jpg",   alt: "Chwila w ogrodzie" },
  { src: "/gallery/kadry-05.jpg",   alt: "Pamiątkowe zdjęcie" },
  { src: "/gallery/kadry-06.jpg",   alt: "Spotkanie w plenerze" },
  { src: "/gallery/kadry-07.jpg",   alt: "Ogród i ludzie" },
  { src: "/gallery/kadry-08.jpg",   alt: "Fundacja latem" },
  { src: "/gallery/kadry-09.jpg",   alt: "Kadr z archiwum fundacji" },
];

const sections = [
  {
    id: "dron",
    title: "Z lotu ptaka",
    description: "Pasieka, ogród i las widziane z drona.",
    photos: dron,
  },
  {
    id: "pasieka",
    title: "Pasieka",
    description: "Praca przy ulach, pszczoły i złoty miód.",
    photos: pasieka,
  },
  {
    id: "ogrod",
    title: "Ogród przez pory roku",
    description: "Wiosna, maj, czerwiec — zioła, kwiaty i rośliny miododajne.",
    photos: ogrod,
  },
  {
    id: "warsztaty",
    title: "Warsztaty i zajęcia plenerowe",
    description: "Kontakt z przyrodą, ruch na świeżym powietrzu i chwile skupienia.",
    photos: warsztaty,
  },
  {
    id: "chwile",
    title: "Miejsca i chwile",
    description: "Kadry z codziennego życia fundacji, goście i otoczenie.",
    photos: chwile,
  },
];

const aspectCycle = [
  "aspect-[4/3]",
  "aspect-[3/2]",
  "aspect-square",
  "aspect-[5/4]",
  "aspect-[4/3]",
  "aspect-[2/3]",
  "aspect-[16/10]",
  "aspect-[3/4]",
];

function GalleryGrid({ photos }: { photos: Photo[] }) {
  return (
    <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
      {photos.map((photo, i) => (
        <figure
          key={photo.src}
          className="group mb-3 break-inside-avoid overflow-hidden rounded-lg shadow-sm"
        >
          <div className={`relative ${aspectCycle[i % aspectCycle.length]}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </figure>
      ))}
    </div>
  );
}

export default function GalleryPage() {
  const totalPhotos = sections.reduce((sum, s) => sum + s.photos.length, 0);

  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-[#f5ede0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-24">
          <SectionIntro
            eyebrow="Galeria"
            title="Kadry z pasieki, ogrodu i plenerowych spotkań."
            lead="Zebraliśmy zdjęcia, które pokazują klimat miejsca: pracę pszczół, sezon ogrodu, warsztatową uważność i prostą radość bycia blisko natury."
          />
          <div className="relative min-h-[340px] overflow-hidden rounded-lg border border-[rgba(180,130,60,0.18)] bg-[#1e1408] shadow-xl sm:min-h-[430px]">
            <Image
              src="/gallery/dron-01.jpg"
              alt="Widok z drona na teren fundacji Lawendowa Barć pod Lasem"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,20,8,0.72)] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-md p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f0c060]">
                Lawendowa Barć pod Lasem
              </p>
              <p className="mt-2 text-xl font-semibold leading-tight text-[#fff8ea]">
                Kolory, zapachy i drobne detale, które najlepiej opowiadają o tym miejscu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BrickDivider />

      {/* ── SECTIONS ── */}
      {sections.map((section, si) => (
        <section
          key={section.id}
          className={si % 2 === 0 ? "bg-[#fffdf8]" : "bg-[#f5ede0]"}
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#c4880a]">
                  <span className="inline-block h-px w-6 bg-[rgba(196,136,10,0.4)]" />
                  Galeria
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-tight text-[#1e1408] sm:text-3xl">
                  {section.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#6a5040]">{section.description}</p>
              </div>
              <span className="shrink-0 text-sm text-[rgba(106,80,64,0.5)]">
                {section.photos.length} zdjęć
              </span>
            </div>
            <GalleryGrid photos={section.photos} />
          </div>
          {si < sections.length - 1 && <BrickDivider />}
        </section>
      ))}

      {/* ── CREDITS ── */}
      <section className="bg-[#1e1408]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm text-[rgba(200,184,152,0.55)]">
              Galeria zawiera {totalPhotos} zdjęć z lat 2016–2024.
            </p>
            <p className="text-sm text-[rgba(200,184,152,0.75)]">
              Zdjęcia:{" "}
              <span className="font-semibold text-[#f0c060]">Joanna Olejnik</span>
              {" i "}
              <span className="font-semibold text-[#f0c060]">Bartosz Słonimski</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
