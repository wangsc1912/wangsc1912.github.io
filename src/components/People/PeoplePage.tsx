import { Link } from "react-router-dom";
import peopleData from "../../data/people.json";
import Icon from "../Icon";
import PageHeader from "../PageHeader";
import DirectorSection from "./DirectorSection";
import PersonCard, { type Person } from "./PersonCard";
import "./people.css";

interface PeopleGroup {
    group: string;
    people?: Person[];
    subgroups?: { title: string; people: Person[] }[];
}

function Members({ people }: { people: Person[] }) {
    return (
        <ul className="members">
            {people.map(person => <PersonCard key={person.name} person={person} />)}
        </ul>
    );
}

function Group({ group, people, subgroups }: PeopleGroup) {
    const sections = subgroups?.filter(sub => sub.people.length);
    if (!people?.length && !sections?.length) return null;
    return (
        <section className="record-section">
            <div>
                <h2>{group}</h2>
                {group === "Alumni" && <p>Positions listed are first job placements.</p>}
            </div>
            <div>
                {!!people?.length && <Members people={people} />}
                {sections?.map(sub => (
                    <section key={sub.title} className="subgroup">
                        <h3>{sub.title}</h3>
                        <Members people={sub.people} />
                    </section>
                ))}
            </div>
        </section>
    );
}

export default function PeoplePage() {
    return (
        <>
            <PageHeader title="People">
                <Link to="/#join" className="text-link">Join MINT Lab <Icon name="arrow" /></Link>
            </PageHeader>
            <div className="wrap page-content">
                <DirectorSection />
                {peopleData.map(group => <Group key={group.group} {...group} />)}
            </div>
        </>
    );
}
