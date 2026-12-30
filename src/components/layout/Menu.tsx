
import LinkButton from "../ui/LinkButton"
import { MenuIcon } from "lucide-react"
import {
    useRef,
    useState,
    type Dispatch,
    type SetStateAction,
    type KeyboardEvent,
} from "react"
import NavigationLink from "./NavigationLink"
import { navs } from "../../constants/navs"

interface MenuLinkProps {
    url: string
    label: string
    setOpen: Dispatch<SetStateAction<boolean>>
}

function MenuLink({ url, label, setOpen }: MenuLinkProps) {
    const handleClick = () => {
        setOpen(false)
    }

    return (
        <NavigationLink
            onClick={handleClick}
            to={url}
            className="text-16 text-body border-t border-border px-7 py-3 md:p-0 md:border-0"
        >
            {label}
        </NavigationLink>
    )
}

function Menu() {
    const [open, setOpen] = useState(false)
    const buttonRef = useRef<HTMLButtonElement>(null)

    const handleClick = () => {
        setOpen(!open)
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
        if (e.key === "Escape" && open) {
            setOpen(false)
            buttonRef.current?.focus()
        }
    }

    return (
        <nav
            className="fixed w-full bg-white z-50 border-b border-border px-4 py-3 md:py-5.5"
            onKeyDown={handleKeyDown}
        >
            <div className="max-w-300 m-auto flex items-center justify-between gap-7">
                <NavigationLink
                    to={navs.home.url}
                    className="flex gap-3 items-center"
                >
                    <span className="w-10 h-10 bg-red text-17 text-white font-semibold rounded-xl flex justify-center items-center">
                        %
                    </span>
                    <span className="text-link font-semibold text-17">
                        Kalkulator Darowizn
                    </span>
                </NavigationLink>

                <div
                    id="mobile-navigation"
                    className="flex overflow-hidden absolute flex-col bottom-0 translate-y-full bg-white right-0 w-full transition-all duration-500 ease-in-out md:translate-0 md:flex-row md:static md:gap-7 md:max-h-max! md:w-fit"
                    style={{ maxHeight: open ? 400 : 0 }}
                >
                    <MenuLink {...navs.howItWorks} setOpen={setOpen} />
                    <MenuLink {...navs.paymentMethods} setOpen={setOpen} />
                    <MenuLink {...navs.organizationSettlement} setOpen={setOpen} />
                    <MenuLink {...navs.faq} setOpen={setOpen} />

                    <div className="w-37.5 mx-7 mb-3 mt-5 md:hidden">
                        <LinkButton to={navs.home.url}>
                            Oblicz ulgę ➝
                        </LinkButton>
                    </div>
                </div>

                <button
                    ref={buttonRef}
                    type="button"
                    aria-label="Menu"
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                    className="cursor-pointer h-12 w-12 rounded-xl border flex items-center justify-center border-border md:hidden"
                    onClick={handleClick}
                >
                    <MenuIcon aria-hidden="true" />
                </button>

                <div className="w-37.5 hidden md:block">
                    <LinkButton to={navs.home.url}>
                        Oblicz ulgę ➝
                    </LinkButton>
                </div>
            </div>
        </nav>
    )
}

export default Menu
