'use client';
import { Modal } from '@/components/modal';
import { getSubject, Subject } from '@/lib/curriculum';
import { dbManager } from '@/lib/firebase';
import { closeModal, openModal } from '@/lib/modal';
import { User } from '@/lib/user';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SubjectsSidebar({ user }: { user: User }) {
    const [enrolled, setEnrolled] = useState<Subject[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const router = useRouter();

    useEffect(() => {
        const fetchEnrolled = async () => {
            const subjectIds = user.enrolled || [];
            const enrolledSubjects = await Promise.all(subjectIds.map(subjectId => getSubject(subjectId)));
            setEnrolled(enrolledSubjects.filter((subject): subject is Subject => subject !== undefined));
        };

        fetchEnrolled();
    }, [user.enrolled]);

    useEffect(() => {
        const fetchSubjects = async () => {
            const subjectsCollection = await dbManager.getCollection(['subjects']);
            setSubjects(subjectsCollection.docs.map((doc) => doc.data as Subject));
        };

        fetchSubjects();
    }, []);

    return (
        <>
            <div className='subjects-sidebar'>
                {enrolled.map((subject) => subject && (
                    <div key={subject?.id} className='subject-item' onClick={() => {
                        router.replace(`/learn/${subject?.id}`);
                    }}>
                        <h2>{subject?.name}</h2>
                    </div>
                ))}
                <div>
                    <button 
                        onClick={() => openModal('subject-selection-modal')} 
                        className='pww-button button-small button-green enroll-subject-button'
                    >
                        <b>+</b>Enroll in Subject
                    </button>
                </div>
            </div>
            <Modal modalId='subject-selection-modal'>
                <h2 className='font-medium subject-selection-modal-title'>Enroll in a Subject</h2>
                <div className='subject-selection-modal-container'>
                    {subjects.map(subject => subject && (
                        <div key={subject.id} className='subject-item' onClick={async () => {
                            await dbManager.updateDoc(['users', user.uid], {
                                enrolled: [...(user.enrolled || []), subject.id]
                            });
                            setEnrolled([...enrolled, subject]);
                            closeModal();
                        }}>
                            <h2 className='subject-item-name'>{subject.name}</h2>
                            <p className='subject-item-desc'>{subject.description}</p>
                        </div>
                    ))}
                </div>
            </Modal>
        </>
    );
}