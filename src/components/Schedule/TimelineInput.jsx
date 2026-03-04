import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSchedule } from '../../context/ScheduleContext';
import { Calendar, Clock, BookOpen, Trash2, ArrowRight } from 'lucide-react';

const TimelineInput = () => {
    const { deadlines, addDeadline, removeDeadline, studyHours, setStudyHours, generateSchedule, courses } = useSchedule();
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('eduai_active_user') || '{}');

    // Get courses the student has applied to
    const appliedCourses = courses.filter(c => c.studentsApplied.some(s => s.email === currentUser.email));
    const hasAppliedCourses = appliedCourses.length > 0;

    const [title, setTitle] = useState(hasAppliedCourses ? appliedCourses[0].title : '');
    const [date, setDate] = useState('');
    const [difficulty, setDifficulty] = useState('Medium');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!title || !date) return;
        addDeadline(title, date, difficulty);
        setTitle('');
        setDate('');
        setDifficulty('Medium');
    };

    const handleGenerate = () => {
        generateSchedule();
        navigate('/student/dashboard');
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card glass-panel mb-6">
                <h1 className="heading-1 text-gradient">Set Your Academic Timeline</h1>
                <p className="text-secondary" style={{ marginBottom: '2rem' }}>
                    Input your upcoming exams, assignments, and available daily study time. We'll generate an adaptive schedule for you.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    {/* Left Column: Form */}
                    <div>
                        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label className="label"><BookOpen size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'text-bottom' }} /> Select Enrolled Course</label>
                                {hasAppliedCourses ? (
                                    <select
                                        className="input-field"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    >
                                        {appliedCourses.map(course => (
                                            <option key={course.id} value={course.title}>
                                                {course.title}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <div className="input-field" style={{ backgroundColor: 'var(--bg-surface-hover)', color: 'var(--text-muted)' }}>
                                        No courses enrolled yet.
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="label"><Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'text-bottom' }} /> Target Date</label>
                                <input
                                    type="date"
                                    className="input-field"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Difficulty / Workload</label>
                                <select
                                    className="input-field"
                                    value={difficulty}
                                    onChange={(e) => setDifficulty(e.target.value)}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-secondary mt-2"
                                disabled={!hasAppliedCourses}
                                style={{ opacity: !hasAppliedCourses ? 0.5 : 1 }}
                            >
                                Add to Timeline
                            </button>
                        </form>

                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                            <label className="label"><Clock size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'text-bottom' }} /> Base Daily Study Hours: {studyHours}h</label>
                            <input
                                type="range"
                                min="1"
                                max="8"
                                value={studyHours}
                                onChange={(e) => setStudyHours(Number(e.target.value))}
                                style={{ width: '100%', cursor: 'pointer' }}
                            />
                        </div>
                    </div>

                    {/* Right Column: List */}
                    <div style={{ backgroundColor: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <h3 className="heading-3 mb-4">Your Deadlines ({deadlines.length})</h3>

                        {deadlines.length === 0 ? (
                            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0', fontStyle: 'italic' }}>
                                No deadlines added yet.
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto' }}>
                                {deadlines.map(d => (
                                    <div key={d.id} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{d.title}</div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem' }}>
                                                <span>{d.date}</span>
                                                <span style={{
                                                    color: d.difficulty === 'High' ? 'var(--danger-color)' : d.difficulty === 'Medium' ? 'var(--warning-color)' : 'var(--success-color)'
                                                }}>{d.difficulty}</span>
                                            </div>
                                        </div>
                                        <button onClick={() => removeDeadline(d.id)} style={{ color: 'var(--danger-color)', padding: '0.5rem' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ marginTop: '3rem', textAlign: 'right' }}>
                    <button
                        className="btn btn-primary"
                        style={{ padding: '1rem 2rem', fontSize: '1rem' }}
                        disabled={deadlines.length === 0 && !hasAppliedCourses}
                        onClick={handleGenerate}
                    >
                        Generate Adaptive Schedule <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TimelineInput;
