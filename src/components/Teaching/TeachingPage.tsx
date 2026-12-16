import teachingData from "../../data/teaching.json";
import PageHeader from "../PageHeader";
import CourseItem from "./CourseItem";

function startYear(semester: string) {
    return Number(semester.match(/\d{4}/)?.[0] ?? 0);
}

const courses = [...teachingData].sort((a, b) => startYear(b.semester) - startYear(a.semester));

export default function TeachingPage() {
    return (
        <>
            <PageHeader title="Teaching" />
            <ul className="wrap page-content">
                {courses.map(course => (
                    <CourseItem key={course.name + course.semester} course={course} />
                ))}
            </ul>
        </>
    );
}
