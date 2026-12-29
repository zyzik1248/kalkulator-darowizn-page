import { Helmet } from "react-helmet-async";
import { useMatches } from "react-router";

type SeoProps = {
    title?: string;
    description?: string;
};

function Seo() {
    const matches = useMatches();

    const currentMatch = [...matches].reverse().find(
        (match) => match.handle && typeof match.handle === "object"
    );

    const handle = currentMatch?.handle as SeoProps | undefined;

    return (
        <Helmet>
            {handle?.title && <title>{handle.title}</title>}
            {handle?.description && (
                <meta name="description" content={handle.description} />
            )}
            {handle?.title && (
                <meta property="og:title" content={handle.title} />
            )}
            {handle?.description && (
                <meta property="og:description" content={handle.description} />
            )}
        </Helmet>
    );
}

export default Seo;