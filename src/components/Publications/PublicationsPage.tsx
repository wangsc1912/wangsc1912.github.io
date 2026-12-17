import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n";
import publicationsBib from "../../data/publications.bib?raw";
import Icon from "../Icon";
import PageHeader from "../PageHeader";
import PublicationItem from "./PublicationItem";
import { publicationsByYear, readPublications } from "./publications";
import "./publications.css";

const papers = readPublications(publicationsBib);

function yearLabel(year: string, zh: boolean) {
    return zh && year === "Undated" ? "年份不详" : year;
}

function YearNav({ groups }: { groups: ReturnType<typeof publicationsByYear> }) {
    const { zh } = useLanguage();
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
        <nav className="year-nav" aria-label={zh ? "发表年份" : "Publication year"}>
            {groups.map(([year]) => (
                <Link key={year} to={`#year-${year}`} aria-current={active === year ? "location" : undefined}>
                    {yearLabel(year, zh)}
                </Link>
            ))}
        </nav>
    );
}

export default function PublicationsPage() {
    const { zh, labels } = useLanguage();
    const [query, setQuery] = useState("");
    const groups = useMemo(() => publicationsByYear(papers, query), [query]);

    return (
        <>
            <PageHeader title={labels.publications}>
                <a className="text-link" href={`https://scholar.google.com/citations?user=NCj3MZoAAAAJ&hl=${zh ? "zh-CN" : "en"}`}
                    target="_blank" rel="noopener noreferrer">
                    {zh ? "更详细论文列表见 Google 学术" : "Full list on Google Scholar"} <Icon name="external" />
                </a>
            </PageHeader>
            <div className="wrap page-content">
                <div className="paper-toolbar">
                    <label className="paper-search">
                        <Icon name="search" size={19} />
                        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                            aria-label={zh ? "搜索论文" : "Search publications"}
                            placeholder={zh ? "按标题、作者、期刊或会议搜索" : "Search by title, author or venue"} />
                    </label>
                    <p className="author-key">
                        <b>#</b> {zh ? "共同第一作者" : "Co-first author"} <b>*</b> {zh ? "通讯作者" : "Corresponding author"}
                    </p>
                </div>
                {groups.length > 0 ? (
                    <div className="publication-list">
                        <YearNav groups={groups} />
                        <div>
                            {groups.map(([year, entries]) => (
                                <section className="paper-year" key={year} id={`year-${year}`}>
                                    <h2>{yearLabel(year, zh)}</h2>
                                    <ul>
                                        {entries.map(paper => <PublicationItem key={paper.key} paper={paper} />)}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="empty-results" role="status">
                        {zh ? "未找到匹配的论文。" : "No matching publications. "}
                        <button className="text-link" onClick={() => setQuery("")}>{zh ? "清空搜索" : "Clear search"}</button>
                    </p>
                )}
            </div>
        </>
    );
}
