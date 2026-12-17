import { parseBibTeX, type BibEntry } from "./bibtex.ts";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Use ISO dates as sort keys. A missing month or day must not invent a publication date.
function publicationDate({ date, year, month, day }: BibEntry["fields"]) {
    if (/^\d{4}(-(?:0[1-9]|1[0-2])(-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(date)) return date;
    if (!/^\d{4}$/.test(year)) return "";
    if (!month) return year;

    const number = Number(month) || months.findIndex(m => m.toLowerCase() === month.slice(0, 3).toLowerCase()) + 1;
    if (!Number.isInteger(number) || number < 1 || number > 12) return year;
    const base = year + "-" + String(number).padStart(2, "0");
    return Number(day) >= 1 && Number(day) <= 31 ? base + "-" + day.padStart(2, "0") : base;
}

function toPublication({ key, fields }: BibEntry) {
    const date = publicationDate(fields);
    const [year, month, day] = date.split("-");
    const shortDate = month ? months[Number(month) - 1] + (day ? " " + Number(day) : "") : year;
    const shortDateZh = month ? Number(month) + "月" + (day ? Number(day) + "日" : "") : year;
    const authors = (fields.author ?? "").split(/\sand\s/i).filter(Boolean).map(author => {
        const [last, first] = author.split(/,\s*/);
        return first ? first + " " + last : last;
    });
    return {
        key, date, shortDate, shortDateZh, authors,
        year: year || "Undated",
        title: (fields.title || key).replaceAll("--", "–"),
        venue: fields.journal ?? fields.booktitle ?? fields.publisher,
        issueYear: fields.year !== year ? fields.year : undefined,
        location: fields.address,
        notes: fields.note,
        url: fields.url || (fields.doi && "https://doi.org/" + fields.doi),
        code: fields.code,
    };
}

export type Publication = ReturnType<typeof toPublication>;

export function readPublications(bib: string) {
    return parseBibTeX(bib).map(toPublication).sort((a, b) => b.date.localeCompare(a.date));
}

export function publicationsByYear(publications: Publication[], query: string) {
    const words = query.trim().toLowerCase().split(/\s+/);
    const groups = new Map<string, Publication[]>();
    for (const paper of publications) {
        const text = [paper.title, paper.venue, ...paper.authors, paper.year, paper.issueYear].join(" ").toLowerCase();
        if (!words.every(word => text.includes(word))) continue;
        const year = groups.get(paper.year);
        if (year) year.push(paper);
        else groups.set(paper.year, [paper]);
    }
    return Array.from(groups);
}
