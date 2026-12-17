import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

export default function Layout() {
    const location = useLocation();
    const { zh, labels } = useLanguage();

    useEffect(() => {
        document.documentElement.lang = zh ? "zh-Hans" : "en";
        document.querySelector('meta[name="description"]')?.setAttribute("content", labels.description);
        const title = document.querySelector("h1")?.textContent;
        document.title = !title || title === "COSINE Lab"
            ? `COSINE Lab | ${zh ? labels.school : "Computing and Storage for Intelligence"}`
            : title + " | COSINE Lab";

        // Keep links to the old journal and conference year sections usable.
        const id = location.hash.slice(1).replace(/^(journal|conference)-/, "year-");
        const target = document.getElementById(id);
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [location, zh, labels]);

    return (
        <>
            <MenuBar />
            <main><Outlet /></main>
            <Footer />
        </>
    );
}
