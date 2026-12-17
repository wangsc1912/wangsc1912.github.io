import { Fragment } from "react";
import { useLanguage } from "../../i18n";
import Icon from "../Icon";
import type { Publication } from "./publications";

const locations: Record<string, string> = {
    "Long Beach, USA": "美国长滩",
    "Hawaii, USA": "美国夏威夷",
};

function Authors({ authors }: { authors: string[] }) {
    return authors.map((author, index) => {
        const marks = author.match(/[#*]+$/)?.[0];
        const name = author.replace(/[#*]+$/, "");
        const isDirector = /^(shaocong wang|wang shaocong)$/i.test(name);
        return (
            <Fragment key={index}>
                {index > 0 && ", "}
                {isDirector ? <strong>{name}</strong> : name === "others" ? "et al." : name}
                {marks && <sup>{marks}</sup>}
            </Fragment>
        );
    });
}

export default function PublicationItem({ paper }: { paper: Publication }) {
    const { zh } = useLanguage();
    const location = zh ? locations[paper.location] ?? paper.location : paper.location;
    const issue = paper.issueYear && (zh ? `${paper.issueYear} 年见刊` : `${paper.issueYear} issue`);
    const note = zh && paper.notes === "Early Access" ? "在线优先发表" : paper.notes;
    return (
        <li className="paper">
            {paper.date && <time dateTime={paper.date}>{zh ? paper.shortDateZh : paper.shortDate}</time>}
            <div>
                <h3 lang="en">
                    {paper.url ? (
                        <a href={paper.url} target="_blank" rel="noopener noreferrer">
                            {paper.title} <Icon name="external" size={17} />
                        </a>
                    ) : paper.title}
                </h3>
                <p className="authors" lang="en"><Authors authors={paper.authors} /></p>
                <div className="paper-meta">
                    <span>{[paper.venue, location, issue].filter(Boolean).join(" · ")}</span>
                    {note && <span>{note}</span>}
                </div>
            </div>
        </li>
    );
}
