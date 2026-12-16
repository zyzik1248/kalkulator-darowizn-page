interface YearComparisonRecordProps {
    name: string
    prevYear: {
        change: string
        isDiff?: boolean
    }
    nextYear: {
        change: string
        isDiff?: boolean
    }
}

function YearComparisonRecord({ name, prevYear, nextYear }: YearComparisonRecordProps) {
    return (
        <div className="border-b border-l border-r border-border first:rounded-t-[20px] last:rounded-b-[20px] first:border-t bg-white px-5 py-4 gap-6 md:flex md:first:rounded-t-none">
            <p className="text-link font-semibold text-17 pb-1 md:w-[27%]">{name}</p>
            <p className={`text-16 pb-1 ${prevYear.isDiff ? "text-red-dark font-semibold" : "text-link"} md:flex-1`}><span className="md:md:hidden">Za 2026: </span>{prevYear.change}</p>
            <p className={`pb-1 ${nextYear.isDiff ? "text-red-dark font-semibold text-17" : "text-link text-16"} md:flex-1`}><span className="md:hidden">Za 2027: </span>{nextYear.change}</p>
        </div>
    )
}

function YearComparisonHeader() {
    return (
        <div className="rounded-t-[20px] border-t border-l border-r border-border bg-faq px-5 py-4 gap-6 hidden md:flex">
            <p className="font-mono text-12 text-body w-[27%]">CO</p>
            <p className="font-mono text-12 text-body flex-1">ROZLICZENIE ZA 2026</p>
            <p className="font-mono text-12 text-red-dark flex-1">OD 2027 · PROJEKT</p>
        </div>
    )
}

function YearComparison() {
    return (
        <div className="px-4 py-14 md:py-26">
            <div className="max-w-300 m-auto">
                <h2 className="text-30 text-link font-bold pb-4 leading-[1.1]">Porównanie: 2026 i 2027</h2>
                <p className="text-17 text-body md:max-w-180">Na czerwono to, co ma się zmienić. Wszystko inne zostaje bez zmian także w projektach na 2027 rok.</p>
                <div className="py-7 md:py-12">
                    <YearComparisonHeader />
                    <div>
                        <YearComparisonRecord name="Limit · PIT na skali" prevYear={{ change: "6% dochodu" }} nextYear={{ change: "Bez zmian" }} />
                        <YearComparisonRecord name="Limit · ryczałt" prevYear={{ change: "6% przychodu" }} nextYear={{ change: "Bez zmian" }} />
                        <YearComparisonRecord name="PIT liniowy" prevYear={{ change: "Brak odliczenia" }} nextYear={{ change: "Bez zmian" }} />
                        <YearComparisonRecord name="Krew i osocze · za 1 litr" prevYear={{ change: "130 zł" }} nextYear={{ change: "260 zł (projekt UD461)", isDiff: true }} />
                        <YearComparisonRecord name="Stawki PIT na skali" prevYear={{ change: "12% do 120 tys. zł, 32% powyżej" }} nextYear={{ change: "12% do 130 tys. zł, 24% do 150 tys. zł, 32% powyżej (projekt UD458)", isDiff: true }} />
                    </div>
                </div>
                <p className="text-body text-15 md:max-w-180">Limit 6% jest wspólny dla darowizn na pożytek publiczny, kult religijny, krwiodawstwo, kształcenie zawodowe i odbudowę zabytków. Projekty na 2027 rok go nie zmieniają.</p>
            </div>
        </div>
    )
}

export default YearComparison