import type { ReactNode } from "react";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <>
            <MenuBar />
            <main>{children}</main>
            <Footer />
        </>
    );
}
