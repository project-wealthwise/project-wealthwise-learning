'use client';
import Header from "@/components/header";
import LearnResource from "@/components/learn/resource";
import { getSubject, Subject } from "@/lib/curriculum";
import React, { useEffect } from "react";
import LearnLesson from "./lesson";

export default function SubjectPage({ params }: { params: Promise<{ subjectId: string }> }) {
    const { subjectId } = React.use(params);
    const [subject, setSubject] = React.useState<Subject|null>(null);

    useEffect(() => {
        async function fetchSubject() {
            const subjectData = await getSubject(subjectId);
            setSubject(subjectData || null);
        }

        fetchSubject();
    }, [subjectId]);

    subject?.lessons.sort((a, b) => a.index.localeCompare(b.index));

    return (
        <div className='subject-page'>
            <Header />
            <div className='subject-page-container'>
                <h1 className='learn-subject-header font-title'>{subject?.name || ''}</h1>
                <h2 className="learn-title font-medium">Resources</h2>
                <div className='learn-resources-container'>
                    {subject?.resources.map((resource, index) => (
                        <div key={index} className='learn-resource-card'>
                            <LearnResource resource={resource} />
                        </div>
                    ))}
                </div>
                <h2 className="learn-title font-medium">Lessons</h2>
                <div className='learn-lessons-container'>
                    {subject?.lessons.filter(lesson => !lesson?.deleted).map((lesson, index) => (
                        <div key={index} className='learn-lesson-card'>
                            <LearnLesson subjectId={subjectId} lesson={lesson} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}