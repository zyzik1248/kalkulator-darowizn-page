import { Plus } from "lucide-react";
import { Minus } from "lucide-react";
import { useState } from "react";
import LinkButton from "../ui/LinkButton";
import HashComponent from "../layout/HashComponent";

interface FaqQuestionProps {
    question: string
    answer: string
    maxH?: number
}

function FaqQuestion({ question, answer, maxH = 200 }: FaqQuestionProps) {
    const [open, setOpen] = useState(false)

    const handleClick = () => {
        setOpen(!open)
    }

    return (
        <div onClick={handleClick} className="p-5 cursor-pointer border-border border transition ease-in-out duration-300 rounded-[20px]" style={{ backgroundColor: open ? "#ffffff" : "#FBFAF6" }}>
            <div className="flex gap-4 items-center">
                <p className="flex-1 text-16 text-link font-semibold">{question}</p>
                <div className="rounded-full border border-border w-7 h-7 flex items-center justify-center shrink-0 relative">
                    <Plus width={16} className="text-link absolute transition ease-in-out duration-300" style={{ scale: open ? 0 : 1 }} />
                    <Minus width={16} className="text-link absolute transition ease-in-out duration-300" style={{ scale: open ? 1 : 0 }} />
                </div>
            </div>
            <div className="overflow-hidden transition-all ease-in-out duration-500" style={{ maxHeight: open ? maxH : 0 }}>
                <div className="pt-4">
                    <p className="text-15 text-body">{answer}</p>
                </div>
            </div>
        </div>
    )

}

function Faq() {
    return (
        <HashComponent id="faq">
            <div className="px-4 py-14 gap-10 items-center bg-canvas md:py-26 lg:flex">
                <div className="max-w-300 m-auto gap-18 md:flex">
                    <div className="w-[32%]">
                        <h2 className="text-link text-30 font-bold leading-[1.1] pb-6 md:text-44">Najczęstsze pytania</h2>
                        <p className="text-17 text-body hidden pt-4 pb-6 md:block">Nie znalazłeś odpowiedzi? Napisz do nas - odpowiadamy w ciągu 2 dni roboczych.</p>
                        <LinkButton className="hidden md:block" to="" theme="white">Zadaj pytanie</LinkButton>
                    </div>
                    <div className="py-7 flex flex-col gap-3 flex-1">
                        <FaqQuestion answer="Przy darowiźnie pieniężnej - potwierdzenie przelewu na rachunek organizacji. Przy rzeczowej - dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi - zaświadczenie z RCKiK." question="Jakie dokumenty potrzebuję, żeby odliczyć darowiznę?" />
                        <FaqQuestion answer="Przy darowiźnie pieniężnej - potwierdzenie przelewu na rachunek organizacji. Przy rzeczowej - dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi - zaświadczenie z RCKiK." question="Czy odliczę darowiznę przy podatku liniowym?" />
                        <FaqQuestion answer="Przy darowiźnie pieniężnej - potwierdzenie przelewu na rachunek organizacji. Przy rzeczowej - dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi - zaświadczenie z RCKiK." question="Co, jeśli przekażę więcej, niż wynosi limit?" />
                        <FaqQuestion answer="Przy darowiźnie pieniężnej - potwierdzenie przelewu na rachunek organizacji. Przy rzeczowej - dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi - zaświadczenie z RCKiK." question="Do kiedy muszę przekazać darowiznę, żeby odliczyć ją za 2026 rok?" />
                        <FaqQuestion answer="Przy darowiźnie pieniężnej - potwierdzenie przelewu na rachunek organizacji. Przy rzeczowej - dokument z jej wartością i oświadczenie obdarowanego o przyjęciu. Przy krwi - zaświadczenie z RCKiK." question="Czy kalkulator zapisuje moje dane?" />
                    </div>
                    <LinkButton className="md:hidden" to="" theme="white">Zadaj pytanie</LinkButton>
                </div>
            </div>
        </HashComponent>
    )
}

export default Faq