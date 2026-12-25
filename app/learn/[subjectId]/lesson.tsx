import { Lesson } from "@/lib/curriculum";

export default function LearnLesson({ subjectId, lesson }: { subjectId: string, lesson: Lesson }) {
    return (
        <>
            <h2 className="learn-lesson-title font-medium">{lesson.name}</h2>
            <p className="learn-lesson-description">{lesson.description}</p>
            <a
                href={`/learn/${subjectId}/lesson/${lesson.id}`}
            >
                <button className="pww-button button-small button-green go-lesson">Go to Lesson</button>
            </a>
        </>
    );
}