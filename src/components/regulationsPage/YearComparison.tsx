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
        <tr className="bg-white flex flex-col first:[&>th]:rounded-t-[20px] last:[&>td]:last:rounded-b-[20px] md:last:[&>td]:border-b md:last:[&>th]:border-b md:table-row md:first:[&>th]:rounded-t-none md:last:[&>td]:last:rounded-br-[20px] md:last:[&>th]:rounded-bl-[20px]">
            <th scope="row" className="border-border border-t border-l border-r md:border-r-0 text-left align-top text-link font-semibold text-17 block pt-4 pb-1 px-5 md:px-6 md:py-5 md:table-cell md:w-[27%]">
                {name}
            </th>
            <td className={` border-border border-l border-r md:border-r-0 md:border-l-0 md:border-b md:border-t text-16 align-top ${prevYear.isDiff ? "text-red-dark font-semibold" : "text-link"} block pb-1 px-5 md:px-6 md:py-5 md:table-cell md:w-[36.5%]`}>
                <span className="md:hidden">Za 2026: </span>
                {prevYear.change}
            </td>
            <td className={`border-border border-l border-r border-b md:border-b-0 md:border-t md:border-l-0 align-top ${nextYear.isDiff ? "text-red-dark font-semibold text-17" : "text-body text-16"} block pb-4 px-5 md:px-6 md:py-5 md:table-cell md:w-[36.5%]`}>
                <span className="md:hidden">Za 2027: </span>
                {nextYear.change}
            </td>
        </tr>
    )
}

function YearComparisonHeader() {
    return (
        <thead className="hidden md:table-header-group">
            <tr className="bg-faq">
                <th scope="col" className="font-normal rounded-tl-[20px] border-t border-l border-border px-5 py-4 text-left font-mono text-12 text-body w-[27%]">
                    CO
                </th>
                <th scope="col" className="font-normal border-t border-border px-5 py-4 text-left font-mono text-12 text-body">
                    ROZLICZENIE ZA 2026
                </th>
                <th scope="col" className="font-normal rounded-tr-[20px] border-t border-r border-border px-5 py-4 text-left font-mono text-12 text-red-dark">
                    OD 2027 · PROJEKT
                </th>
            </tr>
        </thead>
    )
}

function YearComparison() {
    return (
        <div className="px-4 py-14 md:py-26">
            <div className="max-w-300 m-auto">
                <h2 className="text-30 text-link font-bold pb-4 leading-[1.1]">Porównanie: 2026 i 2027</h2>
                <p className="text-17 text-body md:max-w-180">Na czerwono to, co ma się zmienić. Wszystko inne zostaje bez zmian także w projektach na 2027 rok.</p>
                <div className="py-7 md:py-12">
                    <table className="w-full border-separate border-spacing-0">
                        <YearComparisonHeader />
                        <tbody className="block md:table-row-group">
                            <YearComparisonRecord name="Limit · PIT na skali" prevYear={{ change: "6% dochodu" }} nextYear={{ change: "Bez zmian" }} />
                            <YearComparisonRecord name="Limit · ryczałt" prevYear={{ change: "6% przychodu" }} nextYear={{ change: "Bez zmian" }} />
                            <YearComparisonRecord name="PIT liniowy" prevYear={{ change: "Brak odliczenia" }} nextYear={{ change: "Bez zmian" }} />
                            <YearComparisonRecord name="Krew i osocze · za 1 litr" prevYear={{ change: "130 zł" }} nextYear={{ change: "260 zł (projekt UD461)", isDiff: true }} />
                            <YearComparisonRecord name="Stawki PIT na skali" prevYear={{ change: "12% do 120 tys. zł, 32% powyżej" }} nextYear={{ change: "12% do 130 tys. zł, 24% do 150 tys. zł, 32% powyżej (projekt UD458)", isDiff: true }} />
                        </tbody>
                    </table>
                </div>
                <p className="text-body text-15 md:max-w-180">Limit 6% jest wspólny dla darowizn na pożytek publiczny, kult religijny, krwiodawstwo, kształcenie zawodowe i odbudowę zabytków. Projekty na 2027 rok go nie zmieniają.</p>
            </div>
        </div>
    )
}

export default YearComparison