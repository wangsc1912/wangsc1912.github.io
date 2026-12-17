import { Link } from "react-router-dom";
import peopleData from "../../data/people.json";
import { useLanguage } from "../../i18n";
import Icon from "../Icon";
import PageHeader from "../PageHeader";
import DirectorSection from "./DirectorSection";
import PersonCard, { type Person } from "./PersonCard";
import "./people.css";

interface PeopleGroup {
    group: string;
    group_zh: string;
    people?: Person[];
    subgroups?: { title: string; title_zh?: string; people: Person[] }[];
}

function Members({ people }: { people: Person[] }) {
    return (
        <ul className="members">
            {people.map(person => <PersonCard key={person.name} person={person} />)}
        </ul>
    );
}

function Group({ group, group_zh, people, subgroups }: PeopleGroup) {
    const { zh } = useLanguage();
    const sections = subgroups?.filter(sub => sub.people.length);
    if (!people?.length && !sections?.length) return null;
    return (
        <section className="people-group">
            <h2>{zh ? group_zh : group}</h2>
            {group === "Alumni" && <p>{zh ? "所列为毕业后的首份工作。" : "Positions listed are first job placements."}</p>}
            {!!people?.length && <Members people={people} />}
            {sections?.map(sub => (
                <section key={sub.title} className="subgroup">
                    <h3>{zh && sub.title_zh ? sub.title_zh : sub.title}</h3>
                    <Members people={sub.people} />
                </section>
            ))}
        </section>
    );
}

export default function PeoplePage() {
    const { labels } = useLanguage();
    return (
        <>
            <PageHeader title={labels.people}>
                <Link to="..#join" className="text-link">{labels.join} <Icon name="arrow" /></Link>
            </PageHeader>
            <div className="wrap page-content">
                <DirectorSection />
                {peopleData.map(group => <Group key={group.group} {...group} />)}
            </div>
        </>
    );
}
