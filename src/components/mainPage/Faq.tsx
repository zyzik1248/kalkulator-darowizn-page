
import { Plus, Minus } from "lucide-react";
import React, { useState } from "react";
import LinkButton from "../ui/LinkButton";
import HashComponent from "../layout/HashComponent";
import { Link } from "react-router";

interface FaqQuestionProps {
    question: string;
    answer: React.ReactNode;
}

function FaqQuestion({ question, answer }: FaqQuestionProps) {
    const [open, setOpen] = useState(false);

    return (
        <div
            className="p-5 border-border border transition ease-in-out duration-300 rounded-[20px]"
            style={{
                backgroundColor: open ? "#ffffff" : "#FBFAF6",
            }}
        >
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="w-full flex gap-4 items-center text-left cursor-pointer"
            >
                <span className="flex-1 text-16 text-link font-semibold">
                    {question}
                </span>

                <span className="rounded-full border border-border w-7 h-7 flex items-center justify-center shrink-0 relative">
                    <Plus
                        width={16}
                        className="text-link absolute transition ease-in-out duration-300"
                        style={{ scale: open ? 0 : 1 }}
                    />
                    <Minus
                        width={16}
                        className="text-link absolute transition ease-in-out duration-300"
                        style={{ scale: open ? 1 : 0 }}
                    />
                </span>
            </button>

            <div
                className={`grid transition-[grid-template-rows] ease-in-out duration-500 ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
                inert={!open}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="pt-4">
                        <div className="text-15 text-body [&_a]:underline">
                            {answer}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Faq() {
    const faqList = [
        {
            id: 1,
            question: "Komu mogę przekazać darowiznę?",
            answer: (
                <p>
                    Darowiznę można przekazać organizacji pozarządowej (niedziałającej w celu osiągnięcia zysku) prowadzącej działalność pożytku publicznego, kościelnej osobie prawnej, kościelnej jednostce organizacyjnej (tutaj istotny jest cel darowizny) lub stowarzyszeniu jednostek samorządu terytorialnego. W praktyce na przykład zdecydowana większość fundacji czy stowarzyszeń przyjmuje darowizny, które można odliczyć od dochodu. Polecamy jednak upewnić się w fundacji lub stowarzyszeniu, czy w konkretnym przypadku tak faktycznie jest oraz jaka forma pomocy będzie najskuteczniejsza. Dopuszczalne również darowizny np. przekazywane kołom gospodyń wiejskich czy klubom sportowym.
                    <br /><br />
                    Co istotne, obdarowana organizacja <strong>nie musi</strong> posiadać statusu organizacji pożytku publicznego (OPP). Zakres podmiotów, które można wesprzeć darowizną z możliwością odliczenia jej od dochodu jest więc dużo szerszy, niż w przypadku przekazywania 1,5% podatku. By zapłacić niższy podatek musisz jednak darowiznę udokumentować, a następnie odliczyć od dochodu darowizny w zeznaniu podatkowym. Więcej informacji na ten temat znajdziesz poniżej.
                </p>
            ),
        },
        {
            id: 2,
            question: "Co może być darowizną?",
            answer: (
                <p>
                    Najpopularniejszą formą przekazywanych darowizn jest wsparcie finansowe. Pamiętaj jednak, że przekazać i odliczyć od dochodu możesz także darowizny rzeczowe (np. komputery, meble etc.), a także oddaną krew lub osocze.{" "}
                    <Link target="_blank" to="https://podatki.gov.pl/pit/ulgi-odliczenia-i-zwolnienia/darowizny-w-pit">
                        Więcej informacji
                    </Link>{" "}
                    znajdziesz tutaj.
                    <br /><br />
                    Pamiętaj jednak, że darowizną <strong>nie jest</strong> 1,5% podatku przekazywany organizacjom pożytku publicznego przy rozliczeniu podatkowym.
                </p>
            ),
        },
        {
            id: 3,
            question: "Czym jest dochód? Mam wpisać kwotę brutto czy netto?",
            answer: (
                <p>
                    Tak, my też uwielbiamy terminologię podatkową. W skrócie dochód to przychód (brutto) pomniejszony o koszty uzyskania przychodu – najczęściej mieści się gdzieś pomiędzy brutto a netto. Podstawę opodatkowania stanowi dopiero dochód pomniejszony o zapłacone składki na ubezpieczenia społeczne oraz inne odliczenia od dochodu (takie jak np. odliczenie kwot darowizn). Swój ubiegłoroczny dochód możesz znaleźć w zeszłorocznym zeznaniu podatkowym, do pobrania z serwisu{" "}
                    <Link target="_blank" to="https://podatki.gov.pl/">
                        podatki.gov.pl
                    </Link>{" "}
                    (wybierając „PIT”, następnie „Twój e-PIT” i wreszcie zakładkę „złożone dokumenty”). W zależności od formularza kwotę tę znajdziesz w innym miejscu, warto szukać kolumny „Dochody” i wiersza „Razem”, oznaczającego roczną sumę dochodów.
                    <br /><br />
                    <strong>
                        Dla uproszczenia jednak możesz wpisać swoje zarobki netto – wtedy wyliczona kwota darowizn będzie zaniżona o kilkanaście lub kilkadziesiąt procent, ale będziesz miał pewność, że zmieścisz się w limicie 6% (PIT) lub 10% (CIT)!
                    </strong>{" "}
                    Jeśli chcesz dowiedzieć się więcej, polecamy zajrzeć{" "}
                    <Link target="_blank" to="https://poradnikprzedsiebiorcy.pl/-dochod-a-przychod-jaka-jest-miedzy-nimi-roznica">
                        tutaj (dla podatków CIT)
                    </Link>{" "}
                    lub tutaj{" "}
                    <Link target="_blank" to="https://www.pitax.pl/wiedza/poradnik-rozliczenia/przychody-a-dochody/">
                        (dla osób fizycznych, podatków PIT)
                    </Link>.
                </p>
            ),
        },
        {
            id: 4,
            question: "Jak udokumentować darowiznę?",
            answer: (
                <p>
                    W przypadku darowizny pieniężnej potrzebny jest dowód wpłaty darowizny na rzecz konkretnej instytucji, na przykład w postaci potwierdzenia przelewu. Również w przypadku darowizny innej niż pieniężna będziesz potrzebował dokumentów, z których wynika wartość tej darowizny oraz oświadczenia obdarowanego o jej przyjęciu. Z kolei informacje na temat tego, jak odliczyć od dochodu przekazaną krew lub osocze{" "}
                    <Link to="https://poradnikprzedsiebiorcy.pl/-oddanie-krwi-w-zeznaniu-rocznym" target="_blank">
                        znajdziesz tutaj
                    </Link>.
                    <br /><br />
                    Wszystkie dokumenty powinieneś przechowywać na wypadek ewentualnej weryfikacji Twojego zeznania, ale nie musisz ich załączać w chwili jego wypełniania – tam podajesz jedynie sumę wszystkich darowizn za miniony rok.
                </p>
            ),
        },
        {
            id: 5,
            question: "Jak odliczyć darowiznę?",
            answer: (
                <p>
                    Darowiznę możesz odliczyć od dochodu dodając odpowiednie informację – sumaryczną kwotę darowizn – w formularzach PIT-37, PIT-36, PIT-36L, PIT-28 oraz uzupełniając załącznik PIT/O.
                </p>
            ),
        },
        {
            id: 6,
            question: "Jak dużą kwotę mogę maksymalnie odliczyć?",
            answer: (
                <p>
                    Darowizny na cele pożytku publicznego, na cele kultu religijnego i krwiodawstwa podlegają odliczeniu w kwocie dokonanej darowizny, łącznie nie więcej jednak niż w wysokości stanowiącej 6% (PIT) lub 10% (CIT) dochodu uzyskanego w danym roku podatkowym. Darowizny na cele charytatywno-opiekuńcze kościoła podlegają odliczeniu w pełnej kwocie dokonanej darowizny. W przypadku darowizn na cele krwiodawstwa – przysługuje odliczenie w wysokości ekwiwalentu pieniężnego za pobraną krew lub jej składniki.
                </p>
            ),
        },
        {
            id: 7,
            question: "Co jeśli rozliczam się zryczałtowanym albo liniowym podatkiem PIT?",
            answer: (
                <p>
                    Podatnicy rozliczający się liniowym PIT oraz kartą podatkową nie mogą odliczyć większości darowizn, w tym darowizn na cele pożytku publicznego, w zeznaniu podatkowym:{" "}
                    <Link target="_blank" to="https://www.pit.pl/darowizny/">
                        zobacz więcej informacji
                    </Link>.
                    <br /><br />
                    Jeśli rozliczasz się ryczałtem, masz prawo do odliczenia od przychodu darowizn w wysokości do 6% przychodu. Aby wyliczyć maksymalną kwotę darowizn, którą możesz odliczyć, pomnóż swój roczny przychód razy 6%. Z kolei jeśli chcesz dowiedzieć się, o ile mniej podatku zapłacisz – przemnóż kwotę udzielonych darowizn przez Twoją stawkę podatku ryczałtowego. Jeżeli rozliczasz się kilkoma stawkami ryczałtu – policz je osobno dla różnych stawek i kwot!
                </p>
            ),
        },
        {
            id: 8,
            question: "Czy przekazany 1,5% podatku wlicza się w kwotę odliczenia od dochodu?",
            answer: (
                <p>
                    Nie. Możliwość przekazania 1,5% swojego podatku na rzecz organizacji pożytku publicznego (OPP) jest niezależna od odliczania darowizn od dochodu. W przypadku „jednego/półtora procenta” przekazujemy organizacji pożytku publicznego ułamek podatku, który zapłaciliśmy.
                </p>
            ),
        },
        {
            id: 9,
            question: "Czy przekazany 1,5% podatku wlicza się w kwotę odliczenia od dochodu?",
            answer: (
                <p>
                    Nie. Możliwość przekazania 1,5% swojego podatku na rzecz organizacji pożytku publicznego (OPP) jest niezależna od odliczania darowizn od dochodu. W przypadku „jednego/półtora procenta” przekazujemy organizacji pożytku publicznego ułamek podatku, który zapłaciliśmy.
                </p>
            ),
        },
        {
            id: 10,
            question: "Dlaczego kalkulator pokazuje jedynie szacunkową kwotę? Co bierzecie pod uwagę?",
            answer: (
                <p>
                    W naszym szacunku nie bierzemy pod uwagę kosztów uzyskania przychodów, strat z lat ubiegłych czy innych ulg podatkowych. W wyliczeniu bierzemy natomiast pod uwagę kwotę wolną od podatku oraz odpowiednie progi podatkowe. Wyliczenie nie obejmuje osób poniżej 26 roku życia, których obejmuje tzw. „zerowy PIT dla młodych”. Z tych powodów nasze narzędzie ma jedynie charakter orientacyjny – ostateczne wyliczenie kwoty możliwego odliczenia oraz wynikającej z tego niższej kwoty podatku musisz dokonać samodzielnie lub w porozumieniu ze specjalistą.
                </p>
            ),
        },
        {
            id: 11,
            question: "Gdzie otrzymam bardziej precyzyjne informacje?",
            answer: (
                <p>
                    Więcej na stronach podatki.gov.pl w odpowiednich sekcjach{" "}
                    <Link to="https://podatki.gov.pl/pit/ulgi-odliczenia-i-zwolnienia/darowizny-w-pit">
                        odliczenia z tytułu darowizn przy rozliczeniu PIT
                    </Link>{" "}
                    lub{" "}
                    <Link target="_blank" to="https://podatki.gov.pl/cit/ulgi-i-odliczenia/darowizny">
                        odliczenia z tytułu darowizn przy rozliczeniu CIT
                    </Link>{" "}
                    lub w{" "}
                    <Link target="_blank" to="https://www.gov.pl/web/kis">
                        dokumencie Krajowej Administracji Skarbowej
                    </Link>. W razie wątpliwości polecamy skonsultować się z księgowym bądź doradcą podatkowym!
                </p>
            ),
        },
        {
            id: 12,
            question: "Moje wyliczenia nie zgadzają się z szacunkiem kalkulatora. Dlaczego?",
            answer: (
                <p>
                    Nasze wyliczenie ma charakter jedynie szacunkowy i jego celem jest zwiększenie świadomości mechanizmu odliczenia od dochodu, który ma zachęcać Polaków do dobroczynności! Jeśli chcesz poznać dokładne wyliczenie dla Twojego przypadku, skonsultuj się z księgowym bądź doradcą podatkowym. Oczywiście dołożyliśmy wszelkich starań, aby zweryfikować aktualność i poprawność naszego kalkulatora, ale zawiera on kilka koniecznych uproszczeń – stąd mogą wynikać rozbieżności z Twoimi wyliczeniami.
                    <br /><br />
                    W naszym szacunku nie bierzemy pod uwagę kosztów uzyskania przychodów, strat z lat ubiegłych czy innych ulg podatkowych. W wyliczeniu bierzemy natomiast pod uwagę kwotę wolną od podatku oraz odpowiednie progi podatkowe. Wyliczenie nie obejmuje osób poniżej 26 roku życia, których obejmuje tzw. „zerowy PIT dla młodych”. Z tych powodów nasze narzędzie ma jedynie charakter orientacyjny – ostateczne wyliczenie kwoty możliwego odliczenia oraz wynikającej z tego niższej kwoty podatku musisz dokonać samodzielnie lub w porozumieniu ze specjalistą. Nie ponosimy odpowiedzialności za poprawność zeznań podatkowych wypełnionych na podstawie naszego szacunku.
                    <br /><br />
                    Jeśli chcesz poznać szczegóły bądź wykorzystać nasz kalkulator – otwarcie udostępniamy jego szczegóły i kod programistyczny na{" "}
                    <Link to="https://github.com/KlubJagiellonski/kalkulator-darowizn" target="_blank">
                        GitHubie
                    </Link>.
                    <br />
                    Jeżeli widzisz w naszych wyliczeniach jakiś błąd skontaktuj się z nami pod adresem biuro@klubjagiellonski.pl.
                </p>
            ),
        },
    ];

    return (
        <HashComponent id="faq">
            <div className="px-4 py-14 gap-10 items-center bg-canvas md:py-26 lg:flex">
                <div className="max-w-300 m-auto gap-18 md:flex">
                    <div className="w-[32%]">
                        <h2 className="text-link text-30 font-bold leading-[1.1] pb-6 md:text-44">
                            Najczęstsze pytania
                        </h2>
                        <p className="text-17 text-body hidden pt-4 pb-6 md:block">
                            Nie znalazłeś odpowiedzi? Napisz do nas - odpowiadamy w ciągu 2 dni roboczych.
                        </p>
                        <LinkButton className="hidden md:block" to="" theme="white">
                            Zadaj pytanie
                        </LinkButton>
                    </div>

                    <div className="py-7 flex flex-col gap-3 flex-1">
                        {faqList.map((el) => (
                            <FaqQuestion
                                question={el.question}
                                answer={el.answer}
                                key={el.id}
                            />
                        ))}
                    </div>

                    <LinkButton className="md:hidden" to="" theme="white">
                        Zadaj pytanie
                    </LinkButton>
                </div>
            </div>
        </HashComponent>
    );
}

export default Faq;
