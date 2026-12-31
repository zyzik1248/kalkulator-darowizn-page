import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            requestAnimationFrame(() => {
                const target = document.querySelector<HTMLElement>(hash)
                if (target) {
                    target.tabIndex = -1
                    target.scrollIntoView()
                    target.focus({preventScroll: true})
                }
            });
        } else {
            window.scrollTo(0, 0);
            document.body.tabIndex = -1
            document.body.focus()
        }
    }, [pathname, hash]);

    return null;
}