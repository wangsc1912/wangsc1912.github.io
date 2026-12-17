import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import Brand from "./Brand";
import Icon from "./Icon";

const pages = ["home", "people", "publications", "teaching", "service"] as const;

export default function MenuBar() {
    const { zh, labels } = useLanguage();
    const { pathname, search, hash } = useLocation();
    const alternate = zh ? pathname.slice(3) || "/" : "/zh" + (pathname === "/" ? "" : pathname);
    const targetLang = zh ? "en" : "zh-Hans";
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);

    return (
        <header className="site-header" onClick={event => {
            if (open && event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }} onKeyDown={event => {
            if (event.key === "Escape" && open) {
                setOpen(false);
                toggle.current?.focus();
            }
        }} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}>
            <div className="wrap header-inner">
                <Brand />
                <button ref={toggle} className="menu-toggle" onClick={() => setOpen(!open)}
                    aria-label={open ? (zh ? "关闭菜单" : "Close menu") : (zh ? "打开菜单" : "Open menu")}
                    aria-expanded={open} aria-controls="navigation">
                    <Icon name={open ? "close" : "menu"} size={24} />
                </button>
                <nav className={open ? "navigation is-open" : "navigation"} aria-label={zh ? "主导航" : "Main"} id="navigation">
                    {pages.map(page => (
                        <NavLink key={page} to={page === "home" ? "." : page} end>
                            {labels[page]}
                        </NavLink>
                    ))}
                </nav>
                <Link className="language-switch" to={{ pathname: alternate, search, hash }}
                    lang={targetLang} hrefLang={targetLang}>
                    {zh ? "English" : "中文"}
                </Link>
            </div>
        </header>
    );
}
