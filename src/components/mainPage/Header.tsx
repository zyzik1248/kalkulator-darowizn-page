import { isPhoneBrowser } from "../../utils/isPhoneBrowser";
import { Link } from "react-router"
import NavigationLink from "../layout/NavigationLink"
import { navs } from "../../constants/navs"
import type { CSSProperties } from "react";

function Header() {

    const styles = {
        display: "block",
        width: "100%",
        "--dc-text-size": "11px",
        "--dc-heading-size": "16px",
        "--dc-card-shadow": "0 6px 18px rgb(26 27 34 / 14%)",
        "--dc-card-radius": "28px"
    } as CSSProperties;

    return (
        <header className="bg-canvas pt-26 px-4 pb-10 md:pt-41 md:pb-22">
            <div className="max-w-300 m-auto gap-10 md:flex">
                <div className="flex flex-col gap-4 md:gap-6">
                    <p className="font-mono text-12 text-red-dark">ULGA ZA DAROWIZNY · 2026</p>
                    <h1 className="text-link font-bold text-36 leading-[1.1] md:text-48 xl:text-60">Pomagaj więcej. Sprawdź, ile naprawdę kosztuje darowizna.</h1>
                    <p className="text-16 text-body md:hidden">Cztery pytania. Bezpłatnie, bez logowania, nic nie zapisujemy.</p>
                    <p className="text-17 text-body hidden md:block">Odpowiedz na cztery pytania, a policzymy Twój limit odliczenia i pokażemy, jaką część darowizny pokryje niższy podatek.</p>
                    <ul className="flex-col gap-2 hidden md:flex">
                        <li className="text-16 text-link before:content-['✓'] before:mr-2 before:text-ok-text">Bezpłatnie i bez logowania</li>
                        <li className="text-16 text-link before:content-['✓'] before:mr-2 before:text-ok-text">Nic nie zapisujemy - wynik zostaje na Twoim ekranie</li>
                        <li className="text-16 text-link before:content-['✓'] before:mr-2 before:text-ok-text">PIT (skala, ryczałt, liniowy) i CIT</li>
                    </ul>
                    <p className="text-link text-15 hidden md:inline">Prowadzisz fundację? <NavigationLink className="underline font-semibold" to={navs.organizationSettlement.url}>Wstaw kalkulator na swoją stronę</NavigationLink></p>
                </div>
                <div className="pt-4 shrink-0 lg:min-w-160">
                    <div>
                        <donation-calculator style={styles}></donation-calculator>
                    </div>
                    <p className="text-13 pt-4 text-body text-center md:pt-20 md:text-end">Wyliczenie szacunkowe. Nie stanowi porady podatkowej.</p>
                    <Link className="text-center text-15 pt-6 underline text-link block md:hidden" to="/edytor">{isPhoneBrowser() ? "Widget dla fundacji - edytor na komputerze" : "Otwórz edytor widgetu dla fundacji"}</Link>
                </div>
            </div>
        </header>
    )
}

export default Header