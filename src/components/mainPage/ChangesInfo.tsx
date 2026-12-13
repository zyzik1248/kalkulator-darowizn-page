import { Link } from "react-router"
import LinkButton from "../ui/LinkButton"
import { navs } from "../../constants.tsx/navs"

function ChangesInfo() {
    return (
        <header className="bg-canvas px-4 pb-14 md:pt-18 md:pb-26">
            <div className="max-w-300 m-auto gap-10 md:flex">
                <div className="bg-white border border-border rounded-[20px] p-6 w-full items-center md:p-10 md:flex">
                    <div className="flex-1 pb-6">
                        <p className="text-red-dark font-mono text-12 pb-2">AKTUALIZACJA · 2026</p>
                        <p className="text-22 text-link font-bold md:text-26">Co się zmieniło w uldze za darowizny?</p>
                        <p className="hidden text-body text-16 md:block">Aktualne limity, stawki ekwiwalentu za krew i terminy - zebrane w jednym miejscu.</p>
                    </div>
                    <LinkButton to={navs.regulations2026.url} theme="mute">Czytaj o zmianach ➝</LinkButton>
                </div>
            </div>
        </header>
    )
}

export default ChangesInfo