'use client';
import Header from '@/components/header';
import React from 'react';

export default function LearnLessonPage({ params }: { params: Promise<{ subjectId: string, lessonId: string }> }) {
    const { subjectId, lessonId } = React.use(params);
    const [lesson, setLesson] = React.useState<any>(null);

    return (
        <div className='lesson-page'>
            <Header />
            <h1 className='learn-lesson-header font-title'>{lesson?.name || ''}</h1>
            <p className="learn-lesson-description">{lesson?.description}</p>
        </div>
    );
}