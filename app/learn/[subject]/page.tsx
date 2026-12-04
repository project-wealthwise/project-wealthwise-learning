'use client';
import Header from "@/components/header";
import React from "react";

export default function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
    const { subject } = React.use(params);

    return (
        <div className='subject-page'>
            <Header />
            <h1>Subject: {subject}</h1>
            <p>This is the page for the subject with ID: {subject}</p>
        </div>
    );
}