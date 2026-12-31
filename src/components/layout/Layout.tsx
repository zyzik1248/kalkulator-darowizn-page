import Footer from "./Footer"
import RedInfo from "../mainPage/RedInfo"
import { Outlet } from "react-router"
import Menu from "./Menu"
import ScrollToTop from "../ScrollToTop"
import Seo from "./Seo"
import { useRef } from "react"

function Layout() {
    const mainRef = useRef<HTMLElement>(null)

    const handleSkip = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        mainRef.current?.focus()
    }

    return (
        <>
            <a
                href="#tresc"
                onClick={handleSkip}
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:text-link focus:shadow-lg"
            >
                Przejdź do treści
            </a>

            <ScrollToTop />
            <Menu />

            <main id="tresc" ref={mainRef} tabIndex={-1}>
                <Seo />
                <Outlet />
            </main>

            <RedInfo />
            <Footer />
        </>
    )
}

export default Layout