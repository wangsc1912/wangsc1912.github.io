import { useEffect } from "react";
import Brand from "./Brand";

function SiteStats() {
    useEffect(() => {
        // Busuanzi writes to the value elements once. Load it after mount, once per document.
        if (!/^https?:$/.test(window.location.protocol) || document.getElementById("busuanzi-script")) return;

        const script = document.createElement("script");
        script.id = "busuanzi-script";
        script.async = true;
        script.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
        document.head.appendChild(script);
    }, []);

    return (
        <p className="site-stats" aria-live="polite">
            <span>Views <strong id="busuanzi_value_site_pv">—</strong></span>
            <span aria-hidden="true">·</span>
            <span>Visitors <strong id="busuanzi_value_site_uv">—</strong></span>
        </p>
    );
}

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="wrap footer-inner">
                <div>
                    <Brand />
                    <p>Peking University Shenzhen Graduate School</p>
                </div>
                <SiteStats />
            </div>
        </footer>
    );
}
