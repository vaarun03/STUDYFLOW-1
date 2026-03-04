import React from 'react';
import { useSchedule } from '../../context/ScheduleContext';
import { format, parseISO, isToday, isPast } from 'date-fns';
import { CheckCircle2, Circle, AlertTriangle } from 'lucide-react';

const DynamicCalendar = () => {
    const { generatedSchedule, toggleSessionComplete, deadlines, generateSchedule, clearSchedule } = useSchedule();

    const hasApproved = deadlines.some(d => d.approvalStatus === 'Accepted');

    if (!generatedSchedule || generatedSchedule.length === 0) {
        return (
            <div className="card text-center" style={{ padding: '3rem 1rem' }}>
                {hasApproved ? (
                    <p className="text-success mb-4" style={{ color: 'var(--success-color)' }}>Your tutor has approved your schedule! You are good to go.</p>
                ) : (
                    <>
                        <p className="text-secondary mb-4">No schedule active. Set up your timeline or generate one from your courses!</p>
                        <button className="btn btn-primary" onClick={generateSchedule}>
                            Generate Course Timetable
                        </button>
                    </>
                )}
            </div>
        );
    }

    // Group by date
    const groupedSched = generatedSchedule.reduce((acc, curr) => {
        if (!acc[curr.date]) acc[curr.date] = [];
        acc[curr.date].push(curr);
        return acc;
    }, {});

    const dates = Object.keys(groupedSched).sort();
    const isFullyCompleted = generatedSchedule.length > 0 && generatedSchedule.every(s => s.completed);

    return (
        <div className="card glass-panel animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="heading-2 mb-0 text-gradient">Adaptive Schedule</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary" onClick={generateSchedule} style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                        Sync Courses
                    </button>
                    {isFullyCompleted && (
                        <button className="btn btn-primary" onClick={clearSchedule} style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', backgroundColor: 'var(--success-color)' }}>
                            Close Timetable (Finished)
                        </button>
                    )}
                </div>
            </div>

            <div style={{ display: 'grid', gap: '2rem', position: 'relative' }}>
                {/* Timeline Line */}
                <div style={{
                    position: 'absolute',
                    left: '2rem',
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    backgroundColor: 'var(--border-color)',
                    zIndex: 0
                }} />

                {dates.map((dateStr, dIndex) => {
                    const sessions = groupedSched[dateStr];
                    const dateObj = parseISO(dateStr);
                    const isCurrentDay = isToday(dateObj);

                    return (
                        <div key={dateStr} style={{ display: 'flex', gap: '2rem', position: 'relative', zIndex: 1 }}>
                            {/* Date Column */}
                            <div style={{ width: '4rem', flexShrink: 0, textAlign: 'center', backgroundColor: 'var(--bg-color)', padding: '0.25rem 0', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: isCurrentDay ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
                                    {format(dateObj, 'MMM')}
                                </div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: isCurrentDay ? 'var(--primary-color)' : 'var(--text-primary)' }}>
                                    {format(dateObj, 'd')}
                                </div>
                            </div>

                            {/* Sessions Column */}
                            <div style={{ flex: 1, display: 'grid', gap: '1rem' }}>
                                {sessions.map(session => (
                                    <div
                                        key={session.id}
                                        className="card"
                                        style={{
                                            padding: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            borderLeft: session.isCramping ? '4px solid var(--danger-color)' : '1px solid var(--border-color)',
                                            opacity: session.completed ? 0.6 : 1,
                                            transition: 'all var(--transition-fast)'
                                        }}
                                    >
                                        <button
                                            onClick={() => toggleSessionComplete(session.id)}
                                            style={{ color: session.completed ? 'var(--success-color)' : 'var(--text-muted)' }}
                                        >
                                            {session.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                        </button>

                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ fontWeight: 600, textDecoration: session.completed ? 'line-through' : 'none' }}>
                                                {session.title}
                                            </h4>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                {session.duration} hours allocated
                                            </div>
                                        </div>

                                        {session.isCramping && !session.completed && (
                                            <div style={{ color: 'var(--warning-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                                                <AlertTriangle size={16} /> Intensive
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DynamicCalendar;
