export default function LessonButton({ subjectId, lesson }: { subjectId: string, lesson: any }) {
    return (
        <div className='lesson-button'>
            <div className='lesson-popup' id={`lesson-popup-${lesson.id}`}>
            </div>
        </div>
    )
}