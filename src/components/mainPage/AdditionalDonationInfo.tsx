import { Link } from "react-router"
import { ArrowRight, Box, Droplet, type LucideIcon } from "lucide-react";

interface AdditionalDonationProps {
    Icon: LucideIcon
    name: string
    info: string
    desc: string
    link: string
}

function AdditionalDonationCard({ Icon, name, info, desc, link }: AdditionalDonationProps) {
    return (
        <div className="flex p-4 gap-4 items-center border border-border rounded-[20px] md:gap-5 md:p-6">
            <div className="w-11 h-11 bg-soft flex items-center justify-center rounded-2xl md:w-13 md:h-13">
                <Icon className="text-red shrink-0" />
            </div>
            <div className="flex-1 shrink-0">
                <p className="font-semibold text-16 text-link md:text-20 md:pb-2">{name}</p>
                <p className="text-body text-15 md:hidden">{info}</p>
                <p className="text-body text-16 hidden md:block">{desc}</p>
            </div>
            <Link className="md:hidden text-link" to={link}><ArrowRight /></Link>
            <Link className="hidden text-14 font-semibold underline md:block" to={link}>Uwzględnij w wyliczeniu ➝</Link>
        </div>
    )
}

function AdditionalDonationInfo() {
    return (
        <div className="px-4 py-14 max-w-300 m-auto gap-10 items-center md:py-26 lg:flex">
            <div className="md:max-w-120">
                <h2 className="text-30 text-link font-bold leading-[1.1] pb-4 md:text-44">Pomoc to nie tylko przelew</h2>
                <p className="text-16 text-body md:hidden">Dodasz je w ostatnim kroku kalkulatora.</p>
                <p className="text-17 text-body hidden md:block">Kalkulator uwzględnia też wsparcie niepieniężne - dodasz je w ostatnim kroku, przy kwocie darowizny.</p>
            </div>
            <div className="pt-7 flex flex-col gap-4 flex-1 md:max-w-170">
                <AdditionalDonationCard name="Darowizna rzeczowa" info="Wartość z dokumentu, z VAT" desc="Przekazujesz sprzęt, żywność lub ubrania? Odliczysz ich wartość wynikającą z dokumentu - z VAT, jeśli go zapłaciłeś." link="#" Icon={Box} />
                <AdditionalDonationCard name="Krew i osocze" info="Ekwiwalent wg stawek z bieżącego roku" desc="Honorowi dawcy odliczają ekwiwalent za oddaną krew i osocze - wg stawek z bieżącego roku, w ramach limitu 6%." link="#" Icon={Droplet} />
            </div>
        </div>
    )
}

export default AdditionalDonationInfo