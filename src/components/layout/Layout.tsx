import Footer from "./Footer"
import RedInfo from "../mainPage/RedInfo"
import { Outlet } from "react-router"
import Menu from "./Menu"

function Layout() {
    return (
        <>
            <Menu />
            <main>
                <Outlet />
            </main>
            <RedInfo />
            <Footer />
        </>
    )
}

export default Layout