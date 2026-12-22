
import { ArrowLeft } from "lucide-react"
import { Link, useNavigate, useMatches } from "react-router"

interface BreadcrumbHandle {
    breadcrumb?: string
}

function PageNav() {
    const navigate = useNavigate()
    const matches = useMatches()

    const breadcrumbs = matches
        .filter(match => (match.handle as BreadcrumbHandle)?.breadcrumb)
        .map(match => ({
            label: (match.handle as BreadcrumbHandle).breadcrumb!,
            path: match.pathname,
        }))

    return (
        <div className="flex gap-3 items-center">
            <button
                type="button"
                aria-label="Wróć do poprzedniej strony"
                className="cursor-pointer w-9 h-9 flex items-center justify-center bg-white border border-border transition ease-in-out duration-300 rounded-[10px] hover:bg-faq"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <nav aria-label="Okruszki nawigacyjne">
                <ol className="flex gap-2 items-center text-body text-15">
                    {breadcrumbs.map((item, index) => {
                        const isCurrent = index === breadcrumbs.length - 1

                        return (
                            <li
                                key={item.path}
                                className="flex gap-2 items-center"
                            >
                                {index > 0 && (
                                    <span aria-hidden="true">/</span>
                                )}

                                {isCurrent ? (
                                    <span aria-current="page">
                                        {item.label}
                                    </span>
                                ) : (
                                    <Link
                                        to={item.path}
                                        className="hover:underline"
                                    >
                                        {item.label}
                                    </Link>
                                )}
                            </li>
                        )
                    })}
                </ol>
            </nav>
        </div>
    )
}

export default PageNav
