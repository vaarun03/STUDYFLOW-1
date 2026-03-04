import React from 'react';
import { useSchedule } from '../../context/ScheduleContext';
import DynamicCalendar from '../Schedule/DynamicCalendar';
import { Flame, CheckCircle, Target, X, BookOpen, MessageSquare, Video, PlayCircle } from 'lucide-react';
import { isToday, parseISO } from 'date-fns';

const StudentDashboard = () => {
    const { generatedSchedule, notifications, clearNotification, deadlines, courses, applyForCourse, doubts, addDoubt, liveSessions, recordedClasses } = useSchedule();

    const currentUser = JSON.parse(localStorage.getItem('eduai_active_user') || '{}');
    const [applyingCourseId, setApplyingCourseId] = React.useState(null);
    const [studentNameProfile, setStudentNameProfile] = React.useState(currentUser.name || '');
    const [studentInterest, setStudentInterest] = React.useState('');
    const [studentEducation, setStudentEducation] = React.useState('');
    const [selectedCourseForDoubt, setSelectedCourseForDoubt] = React.useState('');
    const [doubtText, setDoubtText] = React.useState('');

    // Filter courses for display
    const enrolledCourses = courses.filter(c => c.studentsApplied.some(s => s.email === currentUser.email));
    const availableCourses = courses.filter(c => !c.studentsApplied.some(s => s.email === currentUser.email));

    // Calculate Stats from the generatedSchedule
    const totalSessions = generatedSchedule ? generatedSchedule.length : 0;
    const completedSessions = generatedSchedule ? generatedSchedule.filter(s => s.completed).length : 0;

    // Overall Completion
    const completionRate = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

    // Daily Progress (Looking at today's tasks)
    const todaySessions = generatedSchedule ? generatedSchedule.filter(s => isToday(parseISO(s.date))) : [];
    const todayCompleted = todaySessions.filter(s => s.completed).length;
    const dailyProgress = todaySessions.length > 0 ? Math.round((todayCompleted / todaySessions.length) * 100) : 0;

    // Mock Streak based on generic completed count (> 0 means active)
    const currentStreak = completedSessions > 0 ? completedSessions : 0;

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
            <header>
                <h1 className="heading-1 text-gradient">Dashboard</h1>
                <p className="text-secondary">Track your progress and stay on top of your deadlines.</p>
            </header>

            {/* Notifications Area */}
            {notifications.length > 0 && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {notifications.map(note => (
                        <div key={note.id} className="animate-fade-in" style={{
                            backgroundColor: note.type === 'success' ? 'var(--success-color)' : 'var(--danger-color)',
                            color: 'white',
                            padding: '1rem 1.5rem',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-lg)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            minWidth: '300px'
                        }}>
                            <div style={{ flex: 1, fontWeight: 500 }}>{note.message}</div>
                            <button onClick={() => clearNotification(note.id)} style={{ color: 'white', opacity: 0.8, transition: 'opacity 0.2s' }} onMouseOver={e => e.currentTarget.style.opacity = 1} onMouseOut={e => e.currentTarget.style.opacity = 0.8}>
                                <X size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Top Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--warning-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <Flame size={32} />
                    </div>
                    <div>
                        <div className="text-secondary">Current Streak</div>
                        <div className="heading-2 mb-0">{currentStreak} Days</div>
                    </div>
                </div>

                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--success-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <Target size={32} />
                    </div>
                    <div>
                        <div className="text-secondary">Today's Daily Goal</div>
                        <div className="heading-2 mb-0" style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                            {dailyProgress}%
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
                                ({todayCompleted}/{todaySessions.length} Tasks)
                            </span>
                        </div>
                    </div>
                </div>

                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--primary-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <CheckCircle size={32} />
                    </div>
                    <div>
                        <div className="text-secondary">Overall Completion</div>
                        <div className="heading-2 mb-0">{completionRate}%</div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
                <div>
                    <DynamicCalendar />
                </div>

                {/* Sidebar/Widgets */}
                <div style={{ display: 'grid', gap: '2rem' }}>
                    <div className="card">
                        <h3 className="heading-3">Your Added Tasks</h3>
                        {(!deadlines || deadlines.length === 0) ? (
                            <p className="text-muted text-sm">You haven't added any tasks yet.</p>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {deadlines.map(d => (
                                    <div key={d.id} style={{ padding: '0.75rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--primary-color)' }}>
                                        <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{d.title}</div>
                                        <div className="text-muted" style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                                            <span>Difficulty: {d.difficulty}</span>
                                            <span>Status: {d.approvalStatus || 'Pending'}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Target size={20} className="text-primary" /> My Enrolled Courses
                        </h3>
                        {enrolledCourses.length > 0 ? (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {enrolledCourses.map(course => (
                                    <div key={course.id} style={{ display: 'flex', flexDirection: 'column', padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--success-color)' }}>
                                        <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{course.title}</div>
                                        <div className="text-secondary" style={{ fontSize: '0.85rem' }}>Instructed by: Mr/Ms. {course.tutorName}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted text-sm border p-4 rounded text-center">You haven't enrolled in any courses yet.</p>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Video size={20} className="text-primary" /> Upcoming Live Sessions
                        </h3>
                        {enrolledCourses.length > 0 ? (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {liveSessions && liveSessions.filter(ls => enrolledCourses.some(c => c.id === ls.courseId)).length > 0 ? (
                                    liveSessions.filter(ls => enrolledCourses.some(c => c.id === ls.courseId)).map(session => {
                                        const cTitle = courses.find(c => c.id === session.courseId)?.title;
                                        return (
                                            <div key={session.id} style={{ display: 'flex', flexDirection: 'column', padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-color)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                                                    <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{session.topic}</span>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{session.date}</div>
                                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{session.time}</div>
                                                    </div>
                                                </div>
                                                <div className="text-sm text-secondary" style={{ marginBottom: '1rem' }}>Course: <strong>{cTitle}</strong></div>
                                                <a href={session.link} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', padding: '0.4rem 0.8rem', fontSize: '0.85rem', width: 'fit-content' }}>Join Meeting Link</a>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-muted text-sm text-center">No live sessions scheduled for your courses at the moment.</p>
                                )}
                            </div>
                        ) : (
                            <p className="text-muted text-sm border p-4 rounded text-center">You must be enrolled in a course to view its live sessions.</p>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <PlayCircle size={20} className="text-primary" /> Recorded Classes
                        </h3>
                        {enrolledCourses.length > 0 ? (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {recordedClasses && recordedClasses.filter(rc => enrolledCourses.some(c => c.id === rc.courseId)).length > 0 ? (
                                    recordedClasses.filter(rc => enrolledCourses.some(c => c.id === rc.courseId)).map(rec => {
                                        const cTitle = courses.find(c => c.id === rec.courseId)?.title;
                                        return (
                                            <div key={rec.id} style={{ display: 'flex', flexDirection: 'column', padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-color)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                                                    <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{rec.title}</span>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Posted: {rec.dateAdded}</div>
                                                    </div>
                                                </div>
                                                <div className="text-sm text-secondary" style={{ marginBottom: '1rem' }}>Course: <strong>{cTitle}</strong></div>
                                                <a href={rec.url} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'inline-flex', padding: '0.4rem 0.8rem', fontSize: '0.85rem', width: 'fit-content' }}>Watch Video</a>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-muted text-sm text-center">No recorded classes scheduled for your courses at the moment.</p>
                                )}
                            </div>
                        ) : (
                            <p className="text-muted text-sm border p-4 rounded text-center">You must be enrolled in a course to view recorded classes.</p>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={20} className="text-primary" /> Ask a Doubt
                        </h3>
                        {enrolledCourses.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <select
                                    className="input-field"
                                    value={selectedCourseForDoubt}
                                    onChange={(e) => setSelectedCourseForDoubt(e.target.value)}
                                >
                                    <option value="">Select Enrolled Course</option>
                                    {enrolledCourses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                </select>
                                <textarea
                                    className="input-field"
                                    placeholder="Type your question here to ask your tutor..."
                                    value={doubtText}
                                    onChange={(e) => setDoubtText(e.target.value)}
                                    rows={3}
                                />
                                <button
                                    className="btn btn-primary"
                                    disabled={!selectedCourseForDoubt || !doubtText.trim()}
                                    onClick={() => {
                                        addDoubt(selectedCourseForDoubt, currentUser.name, currentUser.email, doubtText);
                                        setDoubtText('');
                                    }}
                                >
                                    Submit Doubt
                                </button>

                                {/* Display student doubts */}
                                {doubts.filter(d => d.studentEmail === currentUser.email).length > 0 && (
                                    <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        <h4 className="heading-3" style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>My Recent Doubts</h4>
                                        {doubts.filter(d => d.studentEmail === currentUser.email).slice().reverse().map(d => {
                                            const courseName = courses.find(c => c.id === d.courseId)?.title || 'Course';
                                            return (
                                                <div key={d.id} style={{ backgroundColor: 'var(--bg-surface-hover)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                        <span>{courseName}</span>
                                                        <span>{d.date}</span>
                                                    </div>
                                                    <div style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Q: {d.text}</div>
                                                    {d.reply ? (
                                                        <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', borderLeft: '3px solid var(--success-color)', padding: '0.5rem', borderRadius: '4px', fontSize: '0.9rem' }}>
                                                            <strong>Tutor Reply:</strong> {d.reply}
                                                        </div>
                                                    ) : (
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--warning-color)', fontStyle: 'italic' }}>Pending Tutor Reply...</div>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-muted text-sm">Enroll in a course first to ask questions.</p>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="heading-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <BookOpen size={20} className="text-primary" /> Available Courses
                        </h3>
                        {availableCourses.length > 0 ? (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {availableCourses.map(course => {
                                    const hasApplied = course.studentsApplied.some(s => s.email === currentUser.email);
                                    return (
                                        <div key={course.id} style={{ display: 'flex', flexDirection: 'column', padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)' }}>
                                            <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{course.title}</div>
                                            <p className="text-sm text-secondary" style={{ marginBottom: '0.5rem' }}>{course.description}</p>
                                            <div className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '1rem', backgroundColor: 'var(--bg-color)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                                                Instructed by: <span style={{ fontWeight: 600 }}>Mr/Ms. {course.tutorName}</span><br />
                                                Experts in: {course.tutorQuals}
                                            </div>

                                            {applyingCourseId === course.id ? (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                                                    <input
                                                        type="text"
                                                        className="input-field"
                                                        placeholder="Your Name"
                                                        value={studentNameProfile}
                                                        onChange={e => setStudentNameProfile(e.target.value)}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="input-field"
                                                        placeholder="Why are you interested?"
                                                        value={studentInterest}
                                                        onChange={e => setStudentInterest(e.target.value)}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="input-field"
                                                        placeholder="Your Educational Details"
                                                        value={studentEducation}
                                                        onChange={e => setStudentEducation(e.target.value)}
                                                    />
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button
                                                            className="btn btn-primary"
                                                            style={{ flex: 1, fontSize: '0.875rem' }}
                                                            onClick={() => {
                                                                if (studentNameProfile && studentInterest && studentEducation) {
                                                                    const updatedUser = { ...currentUser, name: studentNameProfile, interest: studentInterest, education: studentEducation };
                                                                    applyForCourse(course.id, updatedUser);
                                                                    setApplyingCourseId(null);
                                                                    // Reset fields but keep name populated from local storage
                                                                    setStudentNameProfile(currentUser.name || '');
                                                                    setStudentInterest('');
                                                                    setStudentEducation('');
                                                                }
                                                            }}
                                                        >
                                                            Confirm Apply
                                                        </button>
                                                        <button
                                                            className="btn btn-secondary"
                                                            style={{ fontSize: '0.875rem', padding: '0.5rem' }}
                                                            onClick={() => setApplyingCourseId(null)}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        if (!hasApplied) setApplyingCourseId(course.id);
                                                    }}
                                                    className={`btn ${hasApplied ? 'btn-secondary' : 'btn-primary'}`}
                                                    style={{ width: '100%', fontSize: '0.875rem' }}
                                                    disabled={hasApplied}
                                                >
                                                    {hasApplied ? 'Applied' : 'Apply Now'}
                                                </button>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <p className="text-muted text-sm border p-4 rounded text-center">No new courses available to apply for.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
