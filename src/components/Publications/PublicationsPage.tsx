import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import publicationsBib from "../../data/publications.bib?raw";
import Icon from "../Icon";
import PageHeader from "../PageHeader";
import PublicationItem from "./PublicationItem";
import { publicationsByYear, readPublications } from "./publications";
import "./publications.css";

const papers = readPublications(publicationsBib);

function YearNav({ groups }: { groups: ReturnType<typeof publicationsByYear> }) {
    const [active, setActive] = useState(groups[0][0]);

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>(".paper-year"));
        const update = () => {
            const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const current = sections.filter(section => section.getBoundingClientRect().top <= 170).pop();
            const selected = bottom ? sections.at(-1) : current ?? sections[0];
            if (selected) setActive(selected.id.slice(5));
        };

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [groups]);

    return (
        <nav className="year-nav" aria-label="Publication year">
            {groups.map(([year]) => (
                <Link key={year} to={`/publications#year-${year}`} aria-current={active === year ? "location" : undefined}>
                    {year}
                </Link>
            ))}
        </nav>
    );
}

export default function PublicationsPage() {
    const [query, setQuery] = useState("");
    const groups = useMemo(() => publicationsByYear(papers, query), [query]);

    return (
        <>
            <PageHeader title="Publications">
                <a className="text-link" href="https://scholar.google.com/citations?user=NCj3MZoAAAAJ&hl=en"
                    target="_blank" rel="noopener noreferrer">
                    Full list on Google Scholar <Icon name="external" />
                </a>
            </PageHeader>
            <div className="wrap page-content">
                <div className="paper-toolbar">
                    <label className="paper-search">
                        <Icon name="search" size={19} />
                        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                            aria-label="Search publications" placeholder="Search by title, author or venue" />
                    </label>
                    <p className="author-key"><b>#</b> Co-first author <b>*</b> Corresponding author</p>
                </div>
                {groups.length > 0 ? (
                    <div className="publication-list">
                        <YearNav groups={groups} />
                        <div>
                            {groups.map(([year, entries]) => (
                                <section className="paper-year" key={year} id={`year-${year}`}>
                                    <h2>{year}</h2>
                                    <ul>
                                        {entries.map(paper => <PublicationItem key={paper.key} paper={paper} />)}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="empty-results" role="status">
                        No matching publications.{" "}
                        <button className="text-link" onClick={() => setQuery("")}>Clear search</button>
                    </p>
                )}
            </div>
        </>
    );
}
