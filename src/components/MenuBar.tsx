import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Brand from "./Brand";
import Icon from "./Icon";

const links = [
    { to: "/", label: "Home" },
    { to: "/people", label: "People" },
    { to: "/publications", label: "Publications" },
    { to: "/teaching", label: "Teaching" },
    { to: "/service", label: "Service" },
];

export default function MenuBar() {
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
                    aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navigation">
                    <Icon name={open ? "close" : "menu"} size={24} />
                </button>
                <nav className={open ? "navigation is-open" : "navigation"} aria-label="Main" id="navigation">
                    {links.map(link => (
                        <NavLink key={link.to} to={link.to}>
                            {link.label}
                        </NavLink>
                    ))}
                    <a className="github" href="https://github.com/wangsc1912" target="_blank"
                        rel="noopener noreferrer" aria-label="GitHub">
                        <img src="github.svg" alt="" width="23" height="23" />
                        <span>GitHub</span>
                    </a>
                </nav>
            </div>
        </header>
    );
}
