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