interface Course {
    code: string;
    name: string;
    level: string;
    semester: string;
    role: string;
    place: string;
}

export default function CourseItem({ course }: { course: Course }) {
    return (
        <li className="record-section course">
            <span>{course.semester}</span>
            <div>
                <h2>{course.name}</h2>
                <p>{[course.code, course.level, course.role, course.place].filter(Boolean).join(" · ")}</p>
            </div>
        </li>
    );
}
