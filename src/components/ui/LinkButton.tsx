import type React from "react"
import { Link } from "react-router"
import NavigationLink from "../layout/NavigationLink"

interface LinkButtonProps{
    to: string
    className?: string
    children: React.ReactNode
    theme?: "red" | "mute" | "white" | "red-white"
}

function LinkButton({to, children, theme, className} : LinkButtonProps){
    const cl = theme=== "mute" ? "border bg-dark text-white border-dark-border hover:bg-dark-muted hover:border-border" : theme === "white" ? "border bg-white text-link border-border hover:bg-faq" : theme === "red-white" ? "bg-white text-red-dark hover:bg-faq" : "bg-red text-white hover:bg-red-dark"

    return(
        <NavigationLink className={`rounded-2xl w-full font-semibold text-15 text-center py-3 px-2 transition ease-in-out block md:max-w-54.25 ${cl} ${className}`} to={to}>
            {children}
        </NavigationLink>
    )
}

export default LinkButton