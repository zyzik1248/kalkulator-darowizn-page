interface UnchangedSingleRule {
    title: string
    desc: string
}

function UnchangedSingleRule({ title, desc }: UnchangedSingleRule) {
    return (
        <div className="p-5 rounded-[20px] border border-border bg-faq">
            <p className="text-link font-semibold text-17 pb-3">{title}</p>
            <p className="text-body text-16">{desc}</p>
        </div>
    )
}

function UnchangedRules() {
    return (
        <div className="px-4 py-14 md:py-26">
            <div className="max-w-300 m-auto gap-18 md:flex">
                <div className="md:w-[32%]">
                    <h2 className="text-link text-30 leading-[1.1] font-bold pb-4 md:text-44">Co zostaje po staremu</h2>
                    <p className="text-body text-17">Zasady, o które pytacie najczęściej, w 2026 roku się nie zmieniły.</p>
                </div>
                <div className="pt-7 flex flex-col gap-3 flex-1">
                    <UnchangedSingleRule title="Do kiedy przekazać darowiznę, żeby odliczyć ją za 2026 rok?" desc="Do 31 grudnia 2026 r. Odliczenie wykazujesz w zeznaniu za 2026 rok z załącznikiem PIT/O, składanym do 30 kwietnia 2027 r." />
                    <UnchangedSingleRule title="Co z kwotą ponad limit?" desc="Przepada. Nadwyżki nie przenosisz na kolejny rok." />
                    <UnchangedSingleRule title="Jakie dokumenty są potrzebne?" desc="Przy darowiźnie pieniężnej: potwierdzenie przelewu na rachunek obdarowanego. Przy rzeczowej: dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi: zaświadczenie z RCKiK." />
                    <UnchangedSingleRule title="Czy przy podatku liniowym coś się zmieniło?" desc="Nie. Darowizn nadal nie odliczysz. Sporny wyjątek to darowizny na kościelną działalność charytatywno-opiekuńczą: NSA dopuszcza odliczenie, fiskus nie. Tu warto zapytać doradcę." />
                </div>
            </div>
        </div>
    )
}

export default UnchangedRules