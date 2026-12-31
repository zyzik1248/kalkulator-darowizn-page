import { navs } from "../../constants/navs"
import HashComponent from "../layout/HashComponent"

interface PointProps {
    number: number,
    title: string,
    subtitle: string
    shortSubtitle: string
}

function Point({ number, title, subtitle, shortSubtitle }: PointProps) {
    return (
        <li className="flex gap-5 px-5 py-4 border border-border rounded-[20px] md:px-6 md:py-6">
            <p className="shrink-0 w-11 h-11 bg-soft flex items-center justify-center rounded-xl font-semibold text-red text-17">{number}</p>
            <div>
                <h3 className=" text-link font-semibold text-16 md:text-20">{title}</h3>
                <p className="text-body text-15 md:hidden">{shortSubtitle}</p>
                <p className="hidden text-body text-16 md:block">{subtitle}</p>
            </div>
        </li>
    )
}

function DonationCostInfo() {
    return (
        <HashComponent id="jak-to-dziala">
            <div className="px-4 py-14 max-w-300 m-auto md:py-26">
                <h2 className="text-30 leading-[1.13] font-bold text-link pb-7 md:pb-4 md:text-44">Od kwoty darowizny do realnego kosztu</h2>
                <p className="hidden max-w-185 text-17 pb-12 text-body md:block">Przepisy pozwalają odliczyć darowizny na cele pożytku publicznego. Kalkulator pokazuje, jaką część kwoty realnie odzyskasz w rozliczeniu rocznym. </p>
                <div className="flex flex-col gap-7 md:gap-8 md:flex-row">
                    <ul className="flex flex-col gap-4 md:w-[50.7%]">
                        <Point number={1} title="Podaj formę rozliczenia" shortSubtitle="Skala, ryczałt, liniowy albo CIT." subtitle="Skala podatkowa, ryczałt, podatek liniowy albo CIT. Jeśli nie wiesz&nbsp;-&nbsp;podpowiemy, gdzie to sprawdzić." />
                        <Point number={2} title="Wpisz dochód i kwotę" shortSubtitle="Limit: 6% dla osób fizycznych, 10% dla spółek." subtitle="Policzymy Twój limit odliczenia: 6% dochodu (lub przychodu przy ryczałcie) dla osób fizycznych, 10% dochodu dla spółek." />
                        <Point number={3} title="Zobacz realny koszt" shortSubtitle="Ile płacisz sam, a ile pokrywa niższy podatek." subtitle="Od razu widzisz, ile zapłacisz z własnej kieszeni, a ile pokryje niższy podatek." />
                    </ul>
                    <div className="px-6 py-5 bg-canvas border border-border rounded-[20px] flex-1 md:p-8">
                        <p className="text-body font-mono text-12 pb-3 md:pb-5">PRZYKŁAD · SKALA 12%</p>
                        <p className="text-15 text-body md:text-16">Darowizna 1 000 zł realnie kosztuje</p>
                        <p className="font-bold text-link text-42 md:text-56">880 zł</p>
                        <div className="h-2.25 bg-link mb-3 mt-1 rounded-full overflow-hidden relative after:border-l-2 after:border-canvas a after:h-full after:right-0 after:block after:absolute after:content-[''] after:w-[7.33%] after:bg-red md:mt-4 md:mb-5"></div>
                        <div className="flex justify-between gap-4 md:pb-5">
                            <p className="text-14 text-body">Twoja kieszeń <span className="font-semibold">880 zł</span></p>
                            <p className="text-14 text-body">Podatek <span className="text-red font-semibold">120 zł</span></p>
                        </div>
                        <div className="hidden border-t border-border md:block">
                            <div className="flex justify-between pt-5">
                                <p className="text-15 text-body">Dochód roczny</p>
                                <p className="text-15 text-link font-semibold">96 000 zł</p>
                            </div>
                            <div className="flex justify-between pt-2">
                                <p className="text-15 text-body">Limit odliczenia (6%)</p>
                                <p className="text-15 text-link font-semibold">5 760 zł</p>
                            </div>
                            <a className="underline text-link text-16 block pt-5 font-semibold" href={navs.kalkulator.url}>Policz dla siebie →</a>
                        </div>
                    </div>
                </div>
            </div>
        </HashComponent>

    )
}

export default DonationCostInfo