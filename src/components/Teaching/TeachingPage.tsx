import teachingData from "../../data/teaching.json";
import { useLanguage } from "../../i18n";
import PageHeader from "../PageHeader";
import CourseItem from "./CourseItem";

function startYear(semester: string) {
    return Number(semester.match(/\d{4}/)?.[0] ?? 0);
}

const courses = [...teachingData].sort((a, b) => startYear(b.semester.en) - startYear(a.semester.en));

export default function TeachingPage() {
    const { labels } = useLanguage();
    return (
        <>
            <PageHeader title={labels.teaching} />
            <ul className="wrap page-content">
                {courses.map(course => (
                    <CourseItem key={course.name.en + course.semester.en} course={course} />
                ))}
            </ul>
        </>
    );
}
