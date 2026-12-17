import { useLanguage } from "../../i18n";
import Icon from "../Icon";
import Education, { type Degrees } from "./Education";

export interface Person {
    name: string;
    name_zh?: string;
    role: string;
    education: Degrees;
    image?: string;
    homepage?: string;
    first_job?: string;
    admission_year?: string;
    research_interest?: string;
}

const roles: Record<string, string> = {
    "PhD Student": "博士生",
    "Master's Student": "硕士生",
    "Research Staff": "科研管理",
    "Postdoctoral Researcher": "博士后",
    "Intern": "科研实习"
};

export default function PersonCard({ person }: { person: Person }) {
    const { zh } = useLanguage();
    const { homepage, image, role, admission_year } = person;
    const name = zh && person.name_zh ? person.name_zh : person.name;
    return (
        <li className="person">
            <div className="portrait" aria-hidden="true">
                {image && <img src={image} alt="" loading="lazy" width="96" height="120" />}
            </div>
            <div className="person-details">
                <h3>
                    {homepage ? <a href={homepage} className="text-link">{name} <Icon name="external" size={15} /></a> : name}
                </h3>
                <p className="role">
                    {zh ? roles[role] ?? role : role}
                    {admission_year && (
                        <span className="period">{admission_year.replace(/-$/, zh ? " 年至今" : "–present")}</span>
                    )}
                </p>
                <Education education={person.education} />
                {person.research_interest && <p>{person.research_interest}</p>}
                {person.first_job && <p>{person.first_job}</p>}
            </div>
        </li>
    );
}
