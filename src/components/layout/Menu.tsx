import { Link } from "react-router"
import LinkButton from "../ui/LinkButton"
import { MenuIcon } from "lucide-react"
import { useState } from "react"

function Menu() {
    const [open, setOpen] = useState(false)

    const handleClick = () =>{
        setOpen(!open)
    }

    return (
        <nav className="px-4 py-5.5 fixed w-full bg-white z-50 border-b border-border">
            <div className="max-w-300 m-auto flex items-center justify-between gap-7">
                <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 bg-red text-17 text-white font-semibold rounded-xl flex justify-center items-center">%</div>
                    <p className="text-link font-semibold text-17">Kalkulator Darowizn</p>
                </div>
                <div className="flex overflow-hidden absolute flex-col bottom-0 translate-y-full bg-white right-0 w-full transition-all duration-500 ease-in-out md:translate-0 md:flex-row md:static md:gap-7 md:max-h-max! md:w-fit" style={{maxHeight: open ? 400 : 0}}>
                    <Link to={"#"} className="text-16 text-body border-t border-border px-7 py-3 md:p-0 md:border-0">Jak to działa</Link>
                    <Link to={"#"} className="text-16 text-body border-t border-border px-7 py-3 md:p-0 md:border-0" >Formy rozliczenia</Link>
                    <Link to={"#"} className="text-16 text-body border-t border-border px-7 py-3 md:p-0 md:border-0">Dla organizacji</Link>
                    <Link to={"#"} className="text-16 text-body border-t border-border px-7 py-3 md:p-0 md:border-0">FAQ</Link>
                    <div className="w-37.5 mx-7 mb-3 mt-5 md:hidden">
                        <LinkButton to="">Oblicz ulgę ➝</LinkButton>
                    </div>
                </div>
                <button className="cursor-pointer h-12 w-12 rounded-xl border flex items-center justify-center border-border md:hidden" onClick={handleClick}>
                    <MenuIcon/>
                </button>
                <div className="w-37.5 hidden md:block">
                    <LinkButton to="">Oblicz ulgę ➝</LinkButton>
                </div>
            </div>
        </nav>
    )
}

export default Menu