import { navs } from "../../constants/navs"
import LinkButton from "../ui/LinkButton"

function RedInfo() {
    return (
        <section aria-labelledby="donation-cta-title" className="px-4 py-14 gap-10 items-center bg-red md:py-22 lg:flex">
            <div className="max-w-300 m-auto w-full items-center md:flex">
                <div className="flex-1">
                    <h2 id="donation-cta-title" className="text-white font-bold text-30 leading-[1.1] pb-4">Dobra pomoc zaczyna się od Ciebie.</h2>
                    <p className="text-white text-16 pb-8 md:hidden">Sprawdź odliczenie - zajmie to minutę.</p>
                    <p className="text-white text-16 hidden md:block">Sprawdź odliczenie i zaplanuj swoją darowiznę - zajmie to minutę.</p>
                </div>
                <LinkButton theme="red-white" to={navs.kalkulator.url}>Oblicz swoją ulgę ➝</LinkButton>
            </div>
        </section>
    )
}

export default RedInfo