import { HashRouter, Navigate, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./components/Home/HomePage";
import PeoplePage from "./components/People/PeoplePage";
import PublicationsPage from "./components/Publications/PublicationsPage";
import TeachingPage from "./components/Teaching/TeachingPage";
import ServicePage from "./components/Service/ServicePage";

export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/zh?" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="people" element={<PeoplePage />} />
                    <Route path="publications" element={<PublicationsPage />} />
                    <Route path="teaching" element={<TeachingPage />} />
                    <Route path="service" element={<ServicePage />} />
                    <Route path="*" element={<Navigate to=".." replace />} />
                </Route>
            </Routes>
        </HashRouter>
    );
}
