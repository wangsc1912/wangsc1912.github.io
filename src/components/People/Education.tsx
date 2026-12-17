import { useLanguage, type LocalizedText } from "../../i18n";

type University = LocalizedText & { short?: string };

export interface Degrees {
    bachelor?: University;
    master?: University;
    phd?: University;
    intern?: University;
}

const degrees = [
    { key: "bachelor", en: "Bachelor", zh: "本科" },
    { key: "master", en: "Master", zh: "硕士" },
    { key: "phd", en: "PhD", zh: "博士" },
    { key: "intern", en: "Intern", zh: "科研实习" },
] as const;

export default function Education({ education }: { education: Degrees }) {
    const { lang, zh } = useLanguage();
    return (
        <dl className="education">
            {degrees.map(degree => {
                const school = education[degree.key];
                return school && (
                    <div key={degree.key}>
                        <dt>{degree[lang]}{zh ? "：" : ": "}</dt>
                        <dd>
                            {!zh && school.short ? (
                                <>
                                    <span className="full-school">{school.en}</span>
                                    <abbr className="short-school" title={school.en}>{school.short}</abbr>
                                </>
                            ) : school[lang]}
                        </dd>
                    </div>
                );
            })}
        </dl>
    );
}
