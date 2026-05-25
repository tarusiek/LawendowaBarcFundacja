import type { Metadata } from "next";
import { BrickDivider } from "@/components/brick-divider";
import { SectionIntro } from "@/components/section-intro";
import { foundation } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Polityka prywatności",
};

const legalBases = [
  "art. 6 ust. 1 lit. a RODO - zgoda na przetwarzanie danych osobowych w przypadku kontaktu pocztą elektroniczną inicjowanego przez Panią/Pana w celu umożliwienia dwustronnego kontaktu, w celach wynikających z treści komunikacji lub w celu nawiązania kontaktu w przyszłości;",
  "art. 6 ust. 1 lit. b RODO - niezbędność do podjęcia działań na żądanie osoby, której dane dotyczą, przed zawarciem umowy oraz po zawarciu umowy w celu wykonywania umowy;",
  "art. 6 ust. 1 lit. e RODO - przetwarzanie jest konieczne do realizacji zadań publicznych oraz zadań realizowanych w interesie publicznym;",
  "art. 6 ust. 1 lit. f RODO - przetwarzanie jest nieodzowne dla realizacji celów wynikających z naszych prawnie uzasadnionych interesów, takich jak utrzymywanie kontaktu, wymiana informacji o działaniach statutowych, zarządzanie relacjami, analiza skuteczności komunikacji, realizacja celów statutowych w interesie społecznym oraz obowiązki sprawozdawcze i kontrolne wobec grantodawców.",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#f5ede0]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionIntro
            eyebrow="Polityka prywatności"
            title="Informacja o przetwarzaniu danych osobowych."
            lead={`Administratorem danych osobowych jest ${foundation.fullName} z siedzibą pod adresem ${foundation.address}. Kontakt: ${foundation.email}.`}
          />
        </div>
      </section>

      <BrickDivider />

      <section className="bg-[#fffdf8]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="space-y-9 text-base leading-8 text-[#4a3520] [overflow-wrap:anywhere]">
            <p>
              Zgodnie z rozporządzeniem Parlamentu Europejskiego i Rady (UE)
              2016/679 z 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych
              w związku z przetwarzaniem danych osobowych i w sprawie swobodnego
              przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO),
              szanując Pani/Pana prywatność, przedstawiamy informacje o tym, kto
              i w jaki sposób przetwarza Państwa dane osobowe.
            </p>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Administrator danych</h2>
              <p className="mt-4">
                Administratorem danych osobowych jest {foundation.fullName} (dalej:
                Fundacja, my), z siedzibą: {foundation.address}. W sprawach
                dotyczących danych osobowych można kontaktować się pod adresem
                e-mail:{" "}
                <a className="font-semibold text-[#315522] underline-offset-4 hover:underline" href={`mailto:${foundation.email}`}>
                  {foundation.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Komu możemy przekazywać dane</h2>
              <p className="mt-4">
                Pani/Pana dane osobowe mogą być przekazywane naszym współpracownikom
                i osobom prowadzącym zajęcia, dzięki którym możliwa jest realizacja
                projektów, a także podmiotom przyznającym granty oraz firmom
                świadczącym na rzecz Fundacji obsługę księgową, prawną lub
                organizacyjną. Dane przetwarzają wyłącznie osoby przez nas upoważnione.
                Nie stosujemy zautomatyzowanego podejmowania decyzji, w tym profilowania.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Podstawy przetwarzania</h2>
              <p className="mt-4">
                Dane osobowe mogą być przetwarzane, zależnie od czynności podjętych
                przez osobę, której dane dotyczą, na podstawie:
              </p>
              <ul className="mt-4 space-y-3">
                {legalBases.map((item) => (
                  <li key={item} className="rounded-md bg-[#faf6ef] px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Zakres i cel przetwarzania</h2>
              <p className="mt-4">
                Dane otrzymujemy bezpośrednio od Państwa, między innymi podczas
                wypełniania formularza zgłoszenia, kontaktu mailowego, zgłoszenia
                osobistego albo udziału w warsztatach i innych projektach
                organizowanych przez Fundację. Zbieramy tylko dane niezbędne do
                udziału w danym projekcie, zwykle imię i nazwisko, numer telefonu
                oraz adres e-mail, a w przypadku uczestników niepełnoletnich dane
                kontaktowe opiekuna. Jeżeli charakter wydarzenia wymaga zebrania
                innych informacji, podanie danych jest dobrowolne, ale konieczne
                do rejestracji. Fundacja nie zbiera danych wrażliwych.
              </p>
              <p className="mt-4">
                Dane przetwarzamy w celu organizacji wydarzeń i projektów. Po ich
                zakończeniu dane możemy przechowywać w celach archiwizacyjnych,
                sprawozdawczych oraz w celu zarządzania relacjami do końca
                działalności Fundacji, chyba że wcześniej zostanie wniesiony
                skuteczny sprzeciw na adres {foundation.email}.
              </p>
              <p className="mt-4">
                Przy okazji organizacji wydarzeń możemy prosić o zgodę na
                informowanie o innych inicjatywach Fundacji. Osoba, która wyraziła
                zgodę, może ją w każdej chwili wycofać i ma prawo żądania
                przeniesienia swoich danych.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Prawa osób, których dane dotyczą</h2>
              <p className="mt-4">
                Ma Pani/Pan prawo dostępu do danych osobowych, ich sprostowania,
                żądania usunięcia, ograniczenia przetwarzania, przenoszenia danych
                oraz wniesienia sprzeciwu z powodu szczególnej sytuacji. Jeżeli
                uzna Pani/Pan, że dane są przetwarzane niezgodnie z prawem, ma
                Pani/Pan prawo wnieść skargę do Prezesa Urzędu Ochrony Danych
                Osobowych. Zachęcamy jednak do wcześniejszego kontaktu z Fundacją,
                abyśmy mogli wyjaśnić wątpliwości i usunąć ewentualne nieprawidłowości.
              </p>
              <p className="mt-4">
                Obecnie nie zamierzamy przekazywać danych do państw trzecich.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Pliki cookies</h2>
              <p className="mt-4">
                Strona internetowa Fundacji nie zbiera automatycznie informacji
                innych niż informacje zawarte w plikach cookies. Są one
                przechowywane w pamięci urządzenia, na którym przeglądają Państwo
                stronę. Cookies umożliwiają korzystanie z funkcji serwisu i nie
                powodują zmian w ustawieniach urządzenia.
              </p>
              <p className="mt-4">
                Dane z cookies wykorzystujemy wyłącznie do celów administracyjnych
                i statystycznych. Nie identyfikujemy użytkowników strony, a
                uzyskanych informacji nie przekazujemy osobom trzecim, z wyjątkiem
                przypadków wynikających z przepisów prawa. Każdy użytkownik może
                zablokować cookies w ustawieniach przeglądarki. Jeśli cookies nie
                zostaną wyłączone, oznacza to zgodę na ich wykorzystanie.
              </p>
              <p className="mt-4">
                Strona może wykorzystywać narzędzia analityczne, takie jak Google
                Analytics. Dane statystyczne analizujemy okazjonalnie, wyłącznie
                w celu poprawy funkcjonalności strony i usług Fundacji.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1e1408]">Zmiany polityki</h2>
              <p className="mt-4">
                Zastrzegamy sobie prawo do zmiany polityki prywatności poprzez
                opublikowanie jej nowej wersji na stronie internetowej Fundacji.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
