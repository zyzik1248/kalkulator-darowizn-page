import { Link } from "react-router"
import NavigationLink from "./NavigationLink"
import { navs } from "../../constants/navs"

function Footer() {
    return (
        <footer className="px-4 pt-10 pb-8 md:pt-16 md:pb-10">
            <div className="max-w-300 m-auto">
                <div className="grid pb-10 justify-between lg:flex md:pb-12 md:grid-cols-2">
                    <div className="col-start-1 col-end-3 col-row-1 pb-8 md:col-end-2 md:max-w-95">
                        <h2 className="text-17 font-semibold text-link pb-2">Kalkulator Darowizn</h2>
                        <p className="text-15 text-body">Bezpłatne narzędzie dla darczyńców i organizacji pożytku publicznego.</p>
                    </div>
                    <div className="col-start-1 col-row-2 flex flex-col gap-5 md:col-start-2 md:col-row-1">
                        <p className="font-mono text-body text-12">NARZĘDZIE</p>
                        <Link className="text-link text-15 leading-none" to="">Kalkulator</Link>
                        <NavigationLink className="text-link text-15 leading-none" to={navs.paymentMethods.url}>Formy rozliczenia</NavigationLink>
                        <Link className="text-link text-15 leading-none" to={navs.regulations2026.url}>Przepisy 2026</Link>
                        <Link className="text-link text-15 leading-none md:hidden" to={navs.faq.url}>FAQ</Link>
                    </div>
                    <div className="col-start-2 col-row-2 flex flex-col gap-5 md:hidden">
                        <p className="font-mono text-body text-12">ORGANIZACJE</p>
                        <Link className="text-link text-15 leading-none" to="">Edytor (komputer)</Link>
                        <Link className="text-link text-15 leading-none" to="">Instrukcja</Link>
                        <Link className="text-link text-15 leading-none" to="">Kontakt</Link>
                        <Link className="text-link text-15 leading-none" to="">Dostępność</Link>
                    </div>
                    <div className="col-start-2 col-row-2 flex-col gap-5 hidden md:flex md:col-start-1">
                        <p className="font-mono text-body text-12">DLA ORGANIZACJI</p>
                        <Link className="text-link text-15 leading-none" to="">Generator widgetu</Link>
                        <Link className="text-link text-15 leading-none" to="">Instrukcja wdrożenia</Link>
                        <Link className="text-link text-15 leading-none" to="">Kontakt</Link>
                    </div>
                    <div className="col-start-2 col-row-2 flex-col gap-5 hidden md:flex md:pt-8 lg:pt-0">
                        <p className="font-mono text-body text-12">INFORMACJE</p>
                        <Link className="text-link text-15 leading-none" to={navs.faq.url}>FAQ</Link>
                        <Link className="text-link text-15 leading-none" to="">Polityka prywatności</Link>
                        <Link className="text-link text-15 leading-none" to="">Deklaracja dostępności</Link>
                    </div>
                </div>
                <div className="border-t border-border pt-10 md:pt-12">
                    <p className="text-14 text-body gap-1 justify-between md:flex">
                        <span>© 2026 Kalkulator Darowizn. </span>
                        <span>Wyliczenia mają charakter szacunkowy i nie stanowią porady podatkowej.</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

