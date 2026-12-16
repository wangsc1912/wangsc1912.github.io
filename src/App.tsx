import { HashRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import HomePage from "./components/Home/HomePage";
import PeoplePage from "./components/People/PeoplePage";
import PublicationsPage from "./components/Publications/PublicationsPage";
import TeachingPage from "./components/Teaching/TeachingPage";
import ServicePage from "./components/Service/ServicePage";

function App() {
    const location = useLocation();

    useEffect(() => {
        const title = document.querySelector("h1")?.textContent;
        document.title = !title || location.pathname === "/" ? "MINT Lab | Memory as INTelligence Lab" : title + " | MINT Lab";

        // Keep links to the old journal and conference year sections usable.
        const id = location.hash.slice(1).replace(/^(journal|conference)-/, "year-");
        const target = document.getElementById(id);
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [location]);

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/people" element={<PeoplePage />} />
                <Route path="/publications" element={<PublicationsPage />} />
                <Route path="/teaching" element={<TeachingPage />} />
                <Route path="/service" element={<ServicePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Layout>
    );
}

const AppWithRouter = () => (
    <HashRouter>
        <App />
    </HashRouter>
);

export default AppWithRouter;
