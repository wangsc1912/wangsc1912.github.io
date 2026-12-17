import { useLanguage, type LocalizedText } from "../../i18n";

interface Course {
    code: string;
    name: LocalizedText;
    level: LocalizedText;
    semester: LocalizedText;
    role: LocalizedText;
    place: LocalizedText;
}

export default function CourseItem({ course }: { course: Course }) {
    const { lang } = useLanguage();
    return (
        <li className="record-section course">
            <span>{course.semester[lang]}</span>
            <div>
                <h2>{course.name[lang]}</h2>
                <p>{[course.code, course.level[lang], course.role[lang], course.place[lang]].filter(Boolean).join(" · ")}</p>
            </div>
        </li>
    );
}
