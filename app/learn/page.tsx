'use client';
import Header from '@/components/header';
import SubjectsSidebar from './sidebar';
import { useEffect, useState } from 'react';
import { getUser, User } from '@/lib/user';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, dbManager } from '@/lib/firebase';
import { DocumentData } from 'firebase/firestore';

export default function LearnPage() {
    const [user, setUser] = useState<User | null>(null);
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            const user = await getUser(currentUser?.uid || '');

            if (user.uid !== 'null') {
                setUser(user);
                setAuthLoading(false);
            }
        });

        return unsubscribe;
    }, []);

    if (authLoading || !user) {
        return (
            <>
                <Header />
                {/* <p>Loading...</p> */}
            </>
        );
    }

    return (
        <div className='root'>
            <Header />
            <div className='learn-page'>
                <SubjectsSidebar user={user} />
                <div className='content'>
                    <h1>Welcome to the Learn Page</h1>
                    <p>This is where you can access your enrolled subjects and learning materials.</p>
                </div>
            </div>
        </div>
    );
}