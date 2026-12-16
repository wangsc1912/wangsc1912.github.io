import { Fragment } from "react";
import Icon from "../Icon";
import type { Publication } from "./publications";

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
    return (
        <li className="paper">
            {paper.date && <time dateTime={paper.date}>{paper.shortDate}</time>}
            <div>
                <h3>
                    {paper.url ? (
                        <a href={paper.url} target="_blank" rel="noopener noreferrer">
                            {paper.title} <Icon name="external" size={17} />
                        </a>
                    ) : paper.title}
                </h3>
                <p className="authors"><Authors authors={paper.authors} /></p>
                <div className="paper-meta">
                    <span>
                        {[paper.venue, paper.location, paper.issueYear && `${paper.issueYear} issue`].filter(Boolean).join(" · ")}
                    </span>
                    {paper.notes && <span>{paper.notes}</span>}
                    {paper.code && (
                        <a className="text-link" href={paper.code} target="_blank" rel="noopener noreferrer">
                            <Icon name="code" size={16} /> Code
                        </a>
                    )}
                </div>
            </div>
        </li>
    );
}
