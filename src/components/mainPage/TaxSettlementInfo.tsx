import { CircleAlert } from "lucide-react";
import HashComponent from "../layout/HashComponent";

interface TaxCardProps {
    prec: number,
    theme?: "normal" | "warning",
    type: string,
    precSufix: string
    info: string
    desc: string
}

function TaxCard({ prec, theme, type, precSufix, info, desc }: TaxCardProps) {
    return (
        <div className={`${theme === "warning" ? "bg-warning border-warning-border" : "bg-white border-border"} rounded-[20px] border py-4 px-5 flex-1 md:pb-7.5`}>
            <div className="flex justify-between items-center pb-2 md:pb-4">
                <p className={`text-12 font-mono ${theme === "warning" ? "text-warning-text" : "text-body"}`}>{type}</p>
                {
                    theme === "warning" ?
                        <p className="text-13 px-2.5 py-1 rounded-full flex gap-1 items-center bg-white text-warning-text"><CircleAlert className="shrink-0" size={15} />Bez ulgi</p> :
                        <p className="text-13 px-2.5 py-1 bg-ok text-ok-text rounded-full">✓ Odliczysz</p>
                }
            </div>
            <p className={`${theme === "warning" ? "text-warning-text" : "text-body"} text-15 md:text-16`}>
                <span className={`text-36 ${theme === "warning" ? "text-warning-text" : "text-link"} font-bold pr-2 md:text-52`}>{prec}%</span>
                <span>{precSufix}</span>
                <span className={`${theme === "warning" ? "block" : ""} md:hidden`}>{theme === "warning" ? "" : " · "}{info}</span>
            </p>
            <p className={`hidden text-16 ${theme === "warning" ? "text-warning-text" : "text-body"} md:block`}>{desc}</p>
        </div>
    )
}

function TaxSettlementInfo() {
    return (
        <HashComponent id="formy-rozliczenia">
            <div className="px-4 py-14 bg-canvas md:py-26">
                <div className="max-w-300 m-auto">
                    <h2 className="text-30 leading-[1.13] font-bold text-link pb-7 md:pb-4 md:text-44">Sprawdź swoją formę rozliczenia</h2>
                    <p className="hidden max-w-185 text-17 pb-12 text-body md:block">Limit odliczenia zależy od tego, jak płacisz podatek. Przy podatku liniowym odliczenie darowizn nie przysługuje - mówimy o tym wprost.</p>
                    <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2">
                        <TaxCard desc="Odliczasz w PIT-37 lub PIT-36 (także JDG na skali). Korzyść wg stawki 12% lub 32%." info="stawka 12% lub 32%" prec={6} precSufix="dochodu" type="PIT · SKALA" />
                        <TaxCard desc="Odliczasz od przychodu w PIT-28. Korzyść zależy od Twojej stawki - od 2% do 17%." info="stawka 2-17%" prec={6} precSufix="przychodu" type="PIT · RYCZAŁT" />
                        <TaxCard desc="Spółki odliczają do 10% dochodu. Korzyść wg stawki CIT 9% lub 19%." info="stawka 9% lub 19%" prec={10} precSufix="dochodu" type="CIT · SPÓŁKI" />
                        <TaxCard desc="Przy podatku liniowym 19% nie odliczysz darowizn na cele pożytku publicznego. Możesz nadal wspierać - bez ulgi." info="Przy podatku liniowym nie odliczysz darowizn. Możesz wspierać - bez ulgi." prec={0} precSufix="brak odliczenia" type="PIT · LINIOWY" theme="warning" />
                    </div>
                </div>
            </div>
        </HashComponent>
    )
}

export default TaxSettlementInfo