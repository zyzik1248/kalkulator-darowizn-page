import type React from "react"

interface HashComponent{
    id: string
    children: React.ReactNode
}

function HashComponent({id, children}: HashComponent) {
    return (
        <div id={id} className="-mt-18 pt-18 outline-none md:-mt-21.25 md:pt-21.25">
            {children}
        </div>
    )
}

export default HashComponent