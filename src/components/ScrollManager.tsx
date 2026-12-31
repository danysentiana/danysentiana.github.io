import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Scrolls to the hash target or the page top on navigation; leaves back/forward to the browser. */
const ScrollManager = () => {
    const { key, pathname, hash } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView();
        } else if (navigationType !== "POP") {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }, [key, pathname, hash, navigationType]);

    return null;
};

export default ScrollManager;
