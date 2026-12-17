import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n";
import Brand from "./Brand";

function SiteStats() {
    const { zh } = useLanguage();
    const valuesRef = useRef<HTMLSpanElement>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");

    useEffect(() => {
        const values = valuesRef.current;
        if (!values) return;

        // The loader can succeed while its separate JSONP request fails or hangs.
        // Observe actual values instead of treating the script's load event as success.
        const timeout = window.setTimeout(() => setStatus("unavailable"), 10000);
        const checkValues = () => {
            const counters = values.querySelectorAll("strong");
            if (counters.length === 2 && Array.from(counters).every(counter => /^\d+$/.test(counter.textContent?.trim() ?? ""))) {
                window.clearTimeout(timeout);
                setStatus("ready");
            }
        };
        const observer = new MutationObserver(checkValues);
        observer.observe(values, { childList: true, characterData: true, subtree: true });
        checkValues();

        let script = document.getElementById("busuanzi-script") as HTMLScriptElement | null;
        const onError = () => setStatus("unavailable");
        if (/^https?:$/.test(window.location.protocol)) {
            if (!script) {
                script = document.createElement("script");
                script.id = "busuanzi-script";
                script.async = true;
                script.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
                script.addEventListener("error", onError);
                document.head.appendChild(script);
            } else {
                script.addEventListener("error", onError);
            }
        }

        return () => {
            window.clearTimeout(timeout);
            observer.disconnect();
            script?.removeEventListener("error", onError);
        };
    }, []);

    return (
        <p className="site-stats" aria-live="polite">
            {status !== "ready" && (
                <span>{status === "loading"
                    ? (zh ? "正在加载访问统计…" : "Loading visitor statistics…")
                    : (zh ? "访问统计暂不可用" : "Visitor statistics temporarily unavailable")}</span>
            )}
            <span ref={valuesRef} className="site-stats-values" hidden={status !== "ready"}>
                <span>{zh ? "浏览量" : "Views"} <strong id="busuanzi_value_site_pv" /></span>
                <span aria-hidden="true">·</span>
                <span>{zh ? "访客数" : "Visitors"} <strong id="busuanzi_value_site_uv" /></span>
            </span>
        </p>
    );
}

export default function Footer() {
    const { labels } = useLanguage();
    return (
        <footer className="site-footer">
            <div className="wrap footer-inner">
                <div className="footer-identity">
                    <Brand />
                    <p>{labels.school}</p>
                </div>
                <SiteStats />
            </div>
        </footer>
    );
}
