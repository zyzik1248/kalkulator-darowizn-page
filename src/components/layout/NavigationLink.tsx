
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";

type NavigationLinkProps = {
    to: string;
    children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export default function NavigationLink({
    to,
    children,
    ...props
}: NavigationLinkProps) {
    const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === "true";

    if (!isGitHubPages) {
        if (to.includes("#")) {
            return (
                <a href={to} {...props}>
                    {children}
                </a>
            );
        }

        return (
            <Link to={to} {...props}>
                {children}
            </Link>
        );
    }

    if (to.startsWith("#")) {
        return (
            <Link to={`/${to}`} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <Link to={to} {...props}>
            {children}
        </Link>
    );
}
