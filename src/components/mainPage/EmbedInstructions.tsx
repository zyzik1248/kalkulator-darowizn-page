import { Monitor } from "lucide-react";
import { isPhoneBrowser } from "../../utils/isPhoneBrowser";
import { useState } from "react";
import LinkButton from "../ui/LinkButton";
import HashComponent from "../layout/HashComponent";
import { navs } from "../../constants/navs";
import { Link } from "react-router";

function EmbedInstructions() {
    const phone = isPhoneBrowser();
    const [isCopy, setIsCopy] = useState(false)

    const embedCode = `<donation-calculator
        data-foundation-name="Klub Jagielloński"
        data-header-title="Ile naprawdę kosztuje Cię darowizna?"
        data-header-description="Odpowiedz na 4 pytania i sprawdź wysokość odliczenia."
    ></donation-calculator>
    <script defer src="https://cdn.jsdelivr.net/gh/KlubJagiellonski/kalkulator-darowizn@main/web-component/donation-calculator.iife.js"></script>`;

    const handleCopy = async () => {
        if (!isCopy) {
            await navigator.clipboard.writeText(embedCode);
            setIsCopy(true)
            setTimeout(() => {
                setIsCopy(false)
            }, 1000)
        }
    };

    return (
        <HashComponent id="dla-organizacji">
            <div className="px-4 py-14 gap-10 items-center bg-dark md:py-26 lg:flex">
                <div className="max-w-300 m-auto flex items-center w-full gap-10">
                    <div className="flex-1 md:w-[49%]">
                        <p className="text-soft font-mono text-12 pb-6">DLA ORGANIZACJI</p>
                        <h2 className="text-white text-30 font-bold leading-[1.1] pb-6 md:text-44">Wstaw kalkulator na stronę swojej fundacji</h2>
                        <p className="text-text-dark text-16 md:hidden">Neutralny widget bez cudzego logo. Dopasuj kolory i opisy, skopiuj kod i wklej w swoim CMS.</p>
                        <p className="hidden text-text-dark text-16 md:block">Neutralny widget bez cudzego logo. Dopasujesz kolory, krój pisma i opisy do swojej identyfikacji, a potem skopiujesz gotowy kod.</p>
                        <ul className="py-6 gap-3 flex flex-col">
                            <li className="flex gap-4 items-center">
                                <p className="text-17 text-white font-semibold flex w-9 h-9 bg-dark-muted rounded-full items-center justify-center">1</p>
                                <p className="text-white text-16">Dostosuj wygląd</p>
                            </li>
                            <li className="flex gap-4 items-center">
                                <p className="text-17 text-white font-semibold flex w-9 h-9 bg-dark-muted rounded-full items-center justify-center">2</p>
                                <p className="text-white text-16">Skopiuj kod osadzenia</p>
                            </li>
                            <li className="flex gap-4 items-center">
                                <p className="text-17 text-white font-semibold flex w-9 h-9 bg-dark-muted rounded-full items-center justify-center">3</p>
                                <p className="text-white text-16">Wklej go na swojej stronie</p>
                            </li>
                        </ul>
                        {phone && (
                            <div className="flex gap-3 p-4 rounded-2xl bg-dark-muted">
                                <Monitor className="text-white" />
                                <div>
                                    <p className="text-14 text-white font-semibold pb-1">Edytor dostępny na komputerze</p>
                                    <p className="text-text-dark text-14">Gotowy widget działa także na telefonach.</p>
                                </div>
                            </div>
                        )}
                        <div className="pt-6 flex flex-wrap gap-3">
                            {!phone && <LinkButton to={navs.editor.url}>Stwórz swój widget ➝</LinkButton>}
                            <LinkButton theme="mute" to="">Instrukcja wdrożenia</LinkButton>
                        </div>
                    </div>
                    <div className="hidden w-[47.66%] bg-dark-muted p-6 flex-1 rounded-[20px] border border-dark-border md:block">
                        <div className="flex justify-between gap-4 items-center pb-6">
                            <p className="text-text-dark font-mono text-12">KOD OSADZENIA · HTML</p>
                            <Link to={navs.editor.url} onClick={handleCopy} className="cursor-pointer flex gap-2 text-14 text-white items-center duration-300 transition ease-in-out border-dark-border border px-3 py-2 rounded-xl hover:bg-dark">
                                <p>Wygeneruj swój kod</p>
                            </Link>
                        </div>
                        <div className="border-t border-dark-border pt-6">
                            <pre className="text-white font-mono text-14 leading-[1.71] whitespace-pre-wrap break-all">
                                <code>{embedCode}</code>
                            </pre>
                            <p className="text-text-dark text-14 pt-6">Działa w kontenerze od 320 px szerokości.</p>
                        </div>
                    </div>
                </div>
            </div>
        </HashComponent>
    )
}

export default EmbedInstructions