import React, { useState } from 'react';
import { AlertTriangle, PlusCircle, CheckCircle } from 'lucide-react';

const mockStudents = [
    { id: 1, name: 'Taylor', weakTopics: ['Thermodynamics', 'Calculus Integrals'], lastScore: 65 },
    { id: 2, name: 'Casey', weakTopics: ['Chemistry Bonds'], lastScore: 45 },
];

const QuizManager = () => {
    const [topic, setTopic] = useState('');
    const [quizzes, setQuizzes] = useState([
        { id: 1, title: 'Week 3 Summary Quiz', status: 'Active', marksAllocated: true }
    ]);

    const handleCreateQuiz = (e) => {
        e.preventDefault();
        if (!topic) return;
        setQuizzes([...quizzes, { id: Date.now(), title: `${topic} Weekly Quiz`, status: 'Draft', marksAllocated: false }]);
        setTopic('');
    };

    const handleReassign = (studentName, weakTopic) => {
        alert(`Reassigned "${weakTopic}" to ${studentName}'s schedule for next week.`);
    };

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
            <header>
                <h1 className="heading-1 text-gradient">Student Management & Quizzes</h1>
                <p className="text-secondary">Address weak areas, assign topics to next week, and create auto-graded quizzes.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>

                {/* Weak Area Detection */}
                <div className="card glass-panel" style={{ border: '1px solid var(--warning-color)' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning-color)' }}>
                        <AlertTriangle size={24} /> Weak Topics Identified
                    </h3>
                    <p className="text-secondary mb-4">The following students scored poorly on quizzes. Re-assign these topics to their schedule for the upcoming week.</p>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {mockStudents.map(student => (
                            <div key={student.id} style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: 600 }}>{student.name}</span>
                                    <span style={{ color: 'var(--danger-color)', fontWeight: 600 }}>Score: {student.lastScore}%</span>
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                    Weak areas: {student.weakTopics.join(', ')}
                                </div>
                                {student.weakTopics.map(wt => (
                                    <button
                                        key={wt}
                                        onClick={() => handleReassign(student.name, wt)}
                                        className="btn btn-secondary w-full"
                                        style={{ justifyContent: 'center', width: '100%', marginBottom: '0.5rem', fontSize: '0.8rem' }}
                                    >
                                        Force Assign '{wt}' to Next Week
                                    </button>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quiz Creator */}
                <div className="card glass-panel">
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <PlusCircle size={24} className="text-primary" /> AI Quiz Generator
                    </h3>
                    <p className="text-secondary mb-4">Input a topic to automatically generate a weekly exam and allocate marks based on student answers.</p>

                    <form onSubmit={handleCreateQuiz} style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Topic covered this week..."
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary">Generate Quiz</button>
                    </form>

                    <h4 className="heading-3 mb-4 mt-2" style={{ fontSize: '1.1rem' }}>Active & Draft Quizzes</h4>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {quizzes.map(q => (
                            <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', borderLeft: q.status === 'Active' ? '3px solid var(--success-color)' : '3px solid var(--text-muted)' }}>
                                <div>
                                    <div style={{ fontWeight: 500 }}>{q.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: {q.status}</div>
                                </div>
                                {q.marksAllocated ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--success-color)', fontSize: '0.875rem' }}>
                                        <CheckCircle size={16} /> Marks Allocated
                                    </div>
                                ) : (
                                    <button className="btn btn-secondary" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>Publish & Allocate Marks</button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default QuizManager;
