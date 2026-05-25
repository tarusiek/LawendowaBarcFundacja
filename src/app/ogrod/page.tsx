import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Ogród",
};

export default function GardenPage() {
  return (
    <PageShell
      eyebrow="Ogród"
      title="Zielony ogród pełen życia."
      lead="Ogród jest zieloną opowieścią o współpracy człowieka z naturą. Rosną tu zioła, warzywa i rośliny miododajne, które zapraszają zapylacze przez cały sezon."
      intro="Zioła, kwiaty i rabaty permakulturowe tworzą przestrzeń do nauki, odpoczynku i wspólnej pracy."
      heroImage="/gallery/ogrod-wiosna-01.jpg"
      blocks={[
        {
          title: "Rośliny i kwiaty",
          text: "Ogród pełen jest roślin miododajnych, ziół i kwiatów. Uprawiane naturalnie, bez chemii, stają się tematem warsztatów, rękodzieła i rozmów o prostych sposobach dbania o otoczenie.",
          label: "Każdy kwiat karmi pszczoły i przyciąga zapylacze.",
          tone: "lavender",
          image: "/gallery/pasieka-09.jpg",
        },
        {
          title: "Permakultura w praktyce",
          text: "Tworzymy rabaty, które korzystają z naturalnych zależności między roślinami. To ogrodnictwo oparte na obserwacji, cierpliwości i szacunku do ziemi.",
          label: "Ogród może wspierać sam siebie, jeśli dobrze rozumie się jego rytm.",
          tone: "earth",
          image: "/gallery/ogrod-czerwiec-15.jpg",
        },
        {
          title: "Ogród przyjazny pszczołom",
          text: "Pokazujemy, jakie rośliny miododajne warto sadzić przy domu, na działce lub balkonie. Nawet mała rabata może stać się stołówką dla zapylaczy.",
          label: "Kwiaty karmią pszczoły i zmieniają najbliższe otoczenie.",
          tone: "leaf",
          image: "/gallery/pasieka-02.jpg",
        },
      ]}
      callout={{
        title: "Chcesz zobaczyć ogród w sezonie?",
        text: "Najlepszy termin wizyty ustalamy indywidualnie, zależnie od kwitnienia, pogody i planu warsztatów.",
        href: "/kontakt",
        cta: "Umów wizytę",
      }}
    />
  );
}
