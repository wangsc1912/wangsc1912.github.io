import Icon from "../Icon";

export interface Person {
    name: string;
    image?: string;
    homepage?: string;
    affiliation?: string;
    degree_info?: string;
    first_job?: string;
    admission_year?: string;
    research_interest?: string;
}

export default function PersonCard({ person }: { person: Person }) {
    const { name, homepage, image, admission_year } = person;
    const portrait = image && <img src={image} alt="" loading="lazy" />;
    return (
        <li className="person">
            {portrait && (homepage ? <a href={homepage} aria-label={name}>{portrait}</a> : portrait)}
            <div>
                <h3>
                    {homepage ? <a href={homepage} className="text-link">{name} <Icon name="external" size={15} /></a> : name}
                </h3>
                {person.affiliation && <p>{person.affiliation}</p>}
                {person.degree_info && <p>{person.degree_info}</p>}
                {person.research_interest && <p>{person.research_interest}</p>}
                {person.first_job && <p>{person.first_job}</p>}
                {admission_year && <p className="period">{admission_year.replace(/-$/, "–present")}</p>}
            </div>
        </li>
    );
}
