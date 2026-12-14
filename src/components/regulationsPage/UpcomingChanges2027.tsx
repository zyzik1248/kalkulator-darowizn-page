import { CircleAlert } from "lucide-react"

interface UpcomingProjectProps {
    name: string
    title: string
    desc: string
    example: string
    for2026: {
        name: string
        value: string
    }
    for2027: {
        name: string
        value: string
    }
    result: {
        name: string
        value: string
    }
    status: string
}

function UpcomingProject({ name, title, desc, example, for2026, for2027, result, status }: UpcomingProjectProps) {
    return (
        <div className="rounded-[20px] px-5 py-6 bg-white border border-border flex-1 md:p-8">
            <div className="flex justify-between items-center pb-5">
                <p className="text-12 font-mono text-body">{name}</p>
                <div className="flex items-center gap-1 text-warning-text font-semibold text-13 bg-warning py-1 px-2.5 rounded-[20px]">
                    <CircleAlert width={16} className=""/>
                    <p className="leading-none">Projekt</p>
                </div>
            </div>
            <p className="leading-[1.1] text-22 text-link font-bold pb-5 md:text-26">{title}</p>
            <p className="text-16 text-body pb-5">{desc}</p>
            <div className="py-5 border-t border-b border-border flex flex-col gap-2">
                <p className="text-12 text-body font-mono">{example}</p>
                <div className="flex justify-between gap-4">
                    <p className="text-body text-15">{for2026.name}</p>
                    <p className="text-link font-semibold text-15">{for2026.value}</p>
                </div>
                <div className="flex justify-between gap-4">
                    <p className="text-body text-15">{for2027.name}</p>
                    <p className="text-red-dark font-semibold text-15">{for2027.value}</p>
                </div>
                <div className="flex justify-between gap-4">
                    <p className="text-body text-15">{result.name}</p>
                    <p className="text-red-dark font-semibold text-15">{result.value}</p>
                </div>
            </div>
            <p className="pt-5 text-body text-14">{status}</p>
        </div>
    )
}

function UpcomingChanges2027() {
    return (
        <div className="px-4 py-14 bg-canvas md:py-22">
            <div className="max-w-300 m-auto">
                <h2 className="text-link font-bold text-30 pb-4 leading-[1.1] md:text-44">Co szykuje się na 2027 rok</h2>
                <p className="text-body text-17">Oba projekty są na etapie prac w parlamencie. Opisujemy je w wersji przyjętej przez rząd.</p>
                <div className="pt-7 flex flex-col gap-3 md:pt-12 md:flex-row md:gap-4">
                    <UpcomingProject
                        name="UD461 · KREW I OSOCZE"
                        title="Darowizna krwi będzie warta dwa razy więcej"
                        desc="Do odliczenia wejdzie podwojona kwota rekompensaty: 2 × 130 zł, czyli 260 zł za każdy litr krwi lub jej składników. Zmiana ma objąć dochody od 1 stycznia 2027 r., więc pierwszy raz skorzystasz z niej w PIT składanym do 30 kwietnia 2028 r. Wspólny limit 6% zostaje."
                        example="PRZYKŁAD · 2 LITRY KRWI · SKALA 12%"
                        for2026={{
                            name: "Odliczenie za 2026",
                            value: "260 zł"
                        }}
                        for2027={{
                            name: "Odliczenie od 2027",
                            value: "520 zł"
                        }}
                        result={{
                            name: "Niższy podatek",
                            value: "31,20 zł → 62,40 zł"
                        }}
                        status="Przyjęty przez Radę Ministrów 29.09.2026 · skierowany do Sejmu"
                    />
                    <UpcomingProject
                        name="UD458 · SKALA PODATKOWA"
                        title="Nowe progi zmienią realny koszt darowizny"
                        desc="Odliczenie obniża dochód, więc jest warte tyle, ile Twoja najwyższa stawka. Projekt przesuwa próg 32% ze 120 tys. na 150 tys. zł i dodaje między nimi stawkę 24%. Przy części dochodów ta sama darowizna da mniejszą ulgę."
                        example="PRZYKŁAD · DAROWIZNA 1 000 ZŁ · DOCHÓD 125 000 ZŁ"
                        for2026={{
                            name: "Niższy podatek za 2026 (32%)",
                            value: "320 zł"
                        }}
                        for2027={{
                            name: "Niższy podatek od 2027 (12%)",
                            value: "120 zł"
                        }}
                        result={{
                            name: "Realny koszt darowizny",
                            value: "680 zł → 880 zł"
                        }}
                        status="Przyjęty przez Radę Ministrów · prace w parlamencie"
                    />
                </div>
            </div>
        </div>
    )
}

export default UpcomingChanges2027