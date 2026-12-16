import test from "node:test";
import assert from "node:assert/strict";
import { publicationsByYear, readPublications } from "../src/components/Publications/publications.ts";

test("journal and conference entries share a descending timeline, with stable ties", () => {
    const papers = readPublications(`
        @inproceedings{a, year={2025}, date={2025-05-10}}
        @article{b, year={2025}, date={2025-05-11}}
        @article{c, year={2025}, date={2025-05-09}}
        @inproceedings{d, year={2025}, date={2025-05-11}}
        @article{e, year={2026}, date={2026-01}}
    `);
    assert.deepEqual(papers.map(p => p.key), ["e", "b", "d", "a", "c"]);
    assert.deepEqual(publicationsByYear(papers, "").map(([year]) => year), ["2026", "2025"]);
});

test("online publication determines the year while preserving the issue year", () => {
    const [paper] = readPublications("@article{x, year={2025}, date={2024-09-18}}");
    assert.equal(paper.year, "2024");
    assert.equal(paper.shortDate, "Sep 18");
    assert.equal(paper.issueYear, "2025");
});

test("partial dates preserve their precision and undated entries sort last", () => {
    const papers = readPublications(`
        @misc{a, title={No date}}
        @article{b, year={2025}}
        @article{c, year={2025}, month=feb}
        @inproceedings{d, year={2025}, month={10}, day={7}}
        @article{e, year={2024}, month={December}}
    `);
    assert.deepEqual(papers.map(p => p.date), ["2025-10-07", "2025-02", "2025", "2024-12", ""]);
});

test("search combines author, title and venue while keeping the date order", () => {
    const papers = readPublications(`
        @article{a, title={Memory arrays}, author={Wang, Shaocong}, journal={Nature}, year={2024}}
        @inproceedings{b, title={Memory systems}, author={Shaocong Wang}, booktitle={DAC}, year={2025}}
    `);
    assert.deepEqual(publicationsByYear(papers, "Wang MEMORY").flatMap(([, entries]) => entries.map(p => p.key)), ["b", "a"]);
    assert.equal(publicationsByYear(papers, "memory dac")[0][1][0].key, "b");
    assert.deepEqual(publicationsByYear(papers, "no match"), []);
});
