import Footer from "./Footer"
import RedInfo from "../mainPage/RedInfo"
import { Outlet } from "react-router"
import Menu from "./Menu"
import ScrollToTop from "../ScrollToTop"
import Seo from "./Seo"

function Layout() {
    return (
        <>
            <ScrollToTop />
            <Menu />
            <main>
                <Seo/>
                <Outlet />
            </main>
            <RedInfo />
            <Footer />
        </>
    )
}

export default Layout