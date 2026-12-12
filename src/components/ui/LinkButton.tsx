import type React from "react"
import { Link } from "react-router"

interface LinkButtonProps{
    to: string
    className?: string
    children: React.ReactNode
    theme?: "red" | "mute"
}

function LinkButton({to, children, theme, className} : LinkButtonProps){
    const cl = theme=== "mute" ? "border border-dark-border hover:bg-dark-muted hover:border-border" : "bg-red  hover:bg-red-dark"

    return(
        <Link className={`rounded-2xl w-full text-white text-15 text-center py-4 px-2 transition ease-in-out block md:max-w-54.25 ${cl} ${className}`} to={to}>
            {children}
        </Link>
    )
}

export default LinkButton