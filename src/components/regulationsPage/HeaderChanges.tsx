import { Check, CircleAlert } from "lucide-react"
import PageNav from "../layout/PageNav"

function HeaderChanges() {
    return (
        <div className="bg-canvas pt-26 pb-12 px-4 md:pt-39.5 md:pb-22">
            <div className="max-w-300 m-auto">
                <PageNav/>
                <p className="text-red-dark font-mono text-12 pb-6 pt-6">AKTUALIZACJA · STAN NA 10 PAŹDZIERNIKA 2026</p>
                <h2 className="text-36 text-link font-bold leading-[1.1] pb-6 md:max-w-225 md:text-60">Co się zmieniło w uldze za darowizny?</h2>
                <p className="text-17 text-body pb-6 md:max-w-185">Krótko: w rozliczeniu za 2026 rok zasady odliczania darowizn są takie same jak rok wcześniej. Zmiany pojawiają się dopiero w rządowych projektach na 2027 rok. Poniżej oba stany w jednym miejscu, z datami i źródłami.</p>
                <div className="pb-6 flex flex-col gap-3 md:flex-row md:gap-4">
                    <div className="bg-white border border-border rounded-[20px] px-5 py-6">
                        <div className="flex justify-between items-center pb-3">
                            <p className="font-mono text-12 text-body">ROZLICZENIE ZA 2026</p>
                            <div className="flex bg-ok rounded-full px-2.5 py-1 text-13 text-ok-text font-semibold items-center gap-1">
                                <Check width={19} />
                                <p>Bez zmian</p>
                            </div>
                        </div>
                        <p className="text-link font-semibold text-20 pb-6 leading-[1.3]">Limity i zasady takie jak w 2025 roku</p>
                        <p className="text-16 text-body">Odliczasz do 6% dochodu (PIT na skali), 6% przychodu (ryczałt) lub 10% dochodu (CIT). Za litr krwi lub osocza nadal 130 zł.</p>
                    </div>
                    <div className="bg-warning border border-warning-border rounded-[20px] px-5 py-6">
                        <div className="flex justify-between items-center pb-3">
                            <p className="font-mono text-12 text-warning-text">OD 2027 · PROJEKTY</p>
                            <div className="flex bg-white rounded-full px-2.5 py-1 text-13 text-warning-text font-semibold items-center gap-1">
                                <CircleAlert width={19} />
                                <p>Projekt</p>
                            </div>
                        </div>
                        <p className="text-warning-text font-semibold text-20 pb-6 leading-[1.3]">Podwójna ulga za krew i nowa skala PIT</p>
                        <p className="text-16 text-warning-text">Rząd przyjął projekty jesienią 2026 r. Mogą się jeszcze zmienić w parlamencie i nie dotyczą rozliczenia za 2026 rok.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeaderChanges