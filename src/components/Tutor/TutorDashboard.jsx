import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, BookOpen, AlertCircle, CheckCircle, Activity, Plus, X, Calendar, CheckCircle2, Circle, MessageSquare, Video, PlayCircle } from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';

const TutorDashboard = () => {
    const { deadlines, generatedSchedule, updateApprovalStatus, courses, addCourse, tutorNotifications, clearTutorNotification, doubts, replyToDoubt, liveSessions, addLiveSession, recordedClasses, addRecordedClass } = useSchedule();
    const [courseTitle, setCourseTitle] = useState('');
    const [courseDesc, setCourseDesc] = useState('');
    const currentUser = JSON.parse(localStorage.getItem('eduai_active_user') || '{}');

    const [tutorNameProfile, setTutorNameProfile] = useState(currentUser.name || '');
    const [tutorQuals, setTutorQuals] = useState('');

    const handleAddCourse = (e) => {
        e.preventDefault();
        if (courseTitle && courseDesc && tutorNameProfile && tutorQuals) {
            addCourse(courseTitle, courseDesc, tutorNameProfile, tutorQuals);
            setCourseTitle('');
            setCourseDesc('');
            setTutorNameProfile(currentUser.name || '');
            setTutorQuals('');
        }
    };

    const myCourses = courses.filter(c => c.tutorName === (currentUser.name || 'Tutor'));
    const myCourseIds = myCourses.map(c => c.id);
    const myDoubts = doubts ? doubts.filter(d => myCourseIds.includes(d.courseId)).slice().reverse() : [];

    // state for reply inputs
    const [replyInputs, setReplyInputs] = useState({});

    const handleReplySubmit = (e, doubtId) => {
        e.preventDefault();
        const text = replyInputs[doubtId];
        if (text && text.trim()) {
            replyToDoubt(doubtId, text);
            setReplyInputs(prev => ({ ...prev, [doubtId]: '' }));
        }
    };

    // Live Session Form State
    const [lsCourseId, setLsCourseId] = useState('');
    const [lsTopic, setLsTopic] = useState('');
    const [lsDate, setLsDate] = useState('');
    const [lsTime, setLsTime] = useState('');
    const [lsLink, setLsLink] = useState('');

    const handleScheduleSession = (e) => {
        e.preventDefault();
        if (lsCourseId && lsTopic && lsDate && lsTime && lsLink) {
            addLiveSession(lsCourseId, lsTopic, lsDate, lsTime, lsLink);
            setLsCourseId('');
            setLsTopic('');
            setLsDate('');
            setLsTime('');
            setLsLink('');
        }
    };

    // Recorded Class Form State
    const [rcCourseId, setRcCourseId] = useState('');
    const [rcTitle, setRcTitle] = useState('');
    const [rcUrl, setRcUrl] = useState('');

    const handleUploadClass = (e) => {
        e.preventDefault();
        if (rcCourseId && rcTitle && rcUrl) {
            addRecordedClass(rcCourseId, rcTitle, rcUrl);
            setRcCourseId('');
            setRcTitle('');
            setRcUrl('');
        }
    };

    // Calculate the Live Active Student's stats based on their schedule
    const totalCompletedHours = generatedSchedule.filter(s => s.completed).reduce((acc, curr) => acc + curr.duration, 0);
    const totalTasks = generatedSchedule.length;
    const compTasks = generatedSchedule.filter(s => s.completed).length;
    const liveScore = totalTasks > 0 ? Math.round((compTasks / totalTasks) * 100) : 0;

    const baseMockedPeers = [
        { student: 'Alex (Peer)', score: 85, hours: 14 },
        { student: 'Jordan (Peer)', score: 92, hours: 18 },
        { student: 'Taylor (Peer)', score: 65, hours: 8 },
    ];

    // Inject the actual live student into the tutor's analytics
    const dynamicReport = [...baseMockedPeers, { student: 'Active Student', score: liveScore, hours: totalCompletedHours }];

    const activeStudentsCount = 4; // 3 peers + 1 live student
    const avgClassScore = Math.round(dynamicReport.reduce((acc, curr) => acc + curr.score, 0) / (dynamicReport.length || 1));
    const requiresAttention = dynamicReport.filter(s => s.score < 70).length;

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
            {/* Tutor Notifications Area */}
            {tutorNotifications && tutorNotifications.length > 0 && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {tutorNotifications.map(note => (
                        <div key={note.id} className="animate-fade-in" style={{
                            backgroundColor: 'var(--primary-color)',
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
                            <button onClick={() => clearTutorNotification(note.id)} style={{ color: 'white', opacity: 0.8, transition: 'opacity 0.2s' }} onMouseOver={e => e.currentTarget.style.opacity = 1} onMouseOut={e => e.currentTarget.style.opacity = 0.8}>
                                <X size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <header>
                <h1 className="heading-1 text-gradient">Tutor Analytics</h1>
                <p className="text-secondary">Overview of student performance, live tracking, and class engagement.</p>
            </header>

            {/* Top Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--primary-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <Users size={24} />
                    </div>
                    <div>
                        <div className="text-secondary">Class Roster size</div>
                        <div className="heading-2 mb-0">{activeStudentsCount}</div>
                    </div>
                </div>

                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--success-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <div className="text-secondary">Avg Class Score</div>
                        <div className="heading-2 mb-0">{avgClassScore}%</div>
                    </div>
                </div>

                <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'var(--danger-color)', color: '#fff', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <div className="text-secondary">Requires Attention</div>
                        <div className="heading-2 mb-0">{requiresAttention}</div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>

                {/* Weekly Report Chart */}
                <div className="card glass-panel">
                    <h3 className="heading-3 mb-4">Weekly Student Report (Scores & Hours)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dynamicReport}>
                                <XAxis dataKey="student" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'var(--bg-surface-hover)' }}
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}
                                />
                                <Bar yAxisId="left" dataKey="score" fill="var(--primary-color)" radius={[4, 4, 0, 0]} name="Quiz Score (%)" />
                                <Bar yAxisId="right" dataKey="hours" fill="var(--secondary-color)" radius={[4, 4, 0, 0]} name="Study Hours" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Live Tracking of Active Student */}
                <div className="card glass-panel" style={{ overflowY: 'auto', maxHeight: '400px' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity className="text-primary" size={20} /> Live: Active Student Deadlines
                    </h3>
                    {deadlines.length === 0 ? (
                        <p className="text-muted">The active student has not added any goals or tasks yet.</p>
                    ) : (
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {deadlines.map(d => (
                                <div key={d.id} style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: `4px solid ${d.difficulty === 'High' ? 'var(--danger-color)' : 'var(--primary-color)'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontWeight: 600 }}>
                                            {d.title}
                                            {d.approvalStatus && (
                                                <span style={{
                                                    marginLeft: '0.5rem',
                                                    fontSize: '0.75rem',
                                                    padding: '0.2rem 0.5rem',
                                                    borderRadius: 'var(--radius-full)',
                                                    backgroundColor: d.approvalStatus === 'Accepted' ? 'var(--success-color)' : (d.approvalStatus === 'Declined' ? 'var(--danger-color)' : 'var(--warning-color)'),
                                                    color: 'white'
                                                }}>
                                                    {d.approvalStatus}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-sm text-secondary" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                                        <span>Due: {d.date}</span>
                                        <span>Difficulty: {d.difficulty}</span>
                                    </div>
                                    {(!d.approvalStatus || d.approvalStatus === 'Pending') && (
                                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                                            <button onClick={() => updateApprovalStatus(d.id, 'Accepted')} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                                                Accept
                                            </button>
                                            <button onClick={() => updateApprovalStatus(d.id, 'Declined')} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}>
                                                Decline
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Active Student's Timetable */}
                <div className="card glass-panel" style={{ overflowY: 'auto', maxHeight: '400px' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar className="text-primary" size={20} /> Active Student's Timetable
                    </h3>
                    {generatedSchedule && generatedSchedule.length === 0 ? (
                        <p className="text-muted">The active student has not generated a timetable yet.</p>
                    ) : (
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {generatedSchedule.map(session => (
                                <div key={session.id} style={{
                                    padding: '1rem',
                                    backgroundColor: 'var(--bg-surface-hover)',
                                    borderRadius: 'var(--radius-md)',
                                    borderLeft: `3px solid ${session.completed ? 'var(--success-color)' : 'var(--primary-color)'}`,
                                    opacity: session.completed ? 0.7 : 1,
                                    display: 'flex',
                                    gap: '1rem',
                                    alignItems: 'center'
                                }}>
                                    <div style={{ color: session.completed ? 'var(--success-color)' : 'var(--text-muted)' }}>
                                        {session.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, textDecoration: session.completed ? 'line-through' : 'none' }}>
                                            {session.title}
                                        </div>
                                        <div className="text-sm text-secondary" style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                                            <span>Date: {session.date}</span>
                                            <span>Duration: {session.duration} hours</span>
                                        </div>
                                        {session.completed && (
                                            <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--success-color)', fontWeight: 600 }}>
                                                Completed by Student
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Student Doubts & Q&A */}
                <div className="card glass-panel" style={{ gridColumn: '1 / -1' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MessageSquare className="text-primary" size={20} /> Student Doubts & Q&A
                    </h3>
                    {myCourseIds.length === 0 ? (
                        <p className="text-muted border p-4 rounded text-center">You do not have any active courses yet.</p>
                    ) : myDoubts.length === 0 ? (
                        <p className="text-muted border p-4 rounded text-center">No doubts from students yet. You're teaching well!</p>
                    ) : (
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {myDoubts.map(d => {
                                const courseName = courses.find(c => c.id === d.courseId)?.title || 'Course';
                                return (
                                    <div key={d.id} style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-color)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <span style={{ fontWeight: 600 }}>{d.studentName} <span className="text-secondary" style={{ fontWeight: 'normal' }}>({courseName})</span></span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{d.date}</span>
                                        </div>
                                        <p style={{ marginBottom: '1rem', fontSize: '0.95rem' }}><strong>Q:</strong> {d.text}</p>

                                        {d.reply ? (
                                            <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '0.75rem', borderRadius: '4px', fontSize: '0.9rem', borderLeft: '3px solid var(--success-color)' }}>
                                                <strong>Your Reply:</strong> {d.reply}
                                            </div>
                                        ) : (
                                            <form onSubmit={(e) => handleReplySubmit(e, d.id)} style={{ display: 'flex', gap: '0.5rem' }}>
                                                <input
                                                    type="text"
                                                    className="input-field"
                                                    placeholder="Type your reply to the student here..."
                                                    value={replyInputs[d.id] || ''}
                                                    onChange={(e) => setReplyInputs(prev => ({ ...prev, [d.id]: e.target.value }))}
                                                />
                                                <button type="submit" className="btn btn-primary" disabled={!replyInputs[d.id]?.trim()}>Send Reply</button>
                                            </form>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Live Sessions Management */}
                <div className="card glass-panel" style={{ gridColumn: '1 / -1' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Video className="text-primary" size={20} /> Group Live Sessions
                    </h3>
                    <p className="text-secondary text-sm mb-4">Are many students asking the same doubt? Organize a live meet to explain concepts in real-time.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                        {/* Schedule Session Form */}
                        <div style={{ backgroundColor: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Schedule a Session</h4>
                            <form onSubmit={handleScheduleSession} style={{ display: 'grid', gap: '0.75rem' }}>
                                <div>
                                    <label className="label">Select Course</label>
                                    <select className="input-field" value={lsCourseId} onChange={e => setLsCourseId(e.target.value)} required>
                                        <option value="">-- Choose Course --</option>
                                        {myCourses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Topic to Discuss</label>
                                    <input type="text" className="input-field" value={lsTopic} onChange={e => setLsTopic(e.target.value)} required placeholder="e.g. Chapter 4 Q&A Sandbox" />
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <label className="label">Date</label>
                                        <input type="date" className="input-field" value={lsDate} onChange={e => setLsDate(e.target.value)} required />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label className="label">Time</label>
                                        <input type="time" className="input-field" value={lsTime} onChange={e => setLsTime(e.target.value)} required />
                                    </div>
                                </div>
                                <div>
                                    <label className="label">Meeting Link (Zoom, Meet, etc.)</label>
                                    <input type="url" className="input-field" value={lsLink} onChange={e => setLsLink(e.target.value)} required placeholder="https://meet.google.com/..." />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    <Plus size={18} /> Schedule Meet
                                </button>
                            </form>
                        </div>
                        {/* Upcoming Sessions List */}
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Upcoming Hosted Sessions</h4>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {liveSessions && liveSessions.filter(ls => myCourseIds.includes(ls.courseId)).length > 0 ? (
                                    liveSessions.filter(ls => myCourseIds.includes(ls.courseId)).map((session) => {
                                        const cTitle = courses.find(c => c.id === session.courseId)?.title;
                                        return (
                                            <div key={session.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-color)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{session.topic}</span>
                                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{session.date} @ {session.time}</span>
                                                </div>
                                                <div className="text-sm text-secondary">Course: <strong>{cTitle}</strong></div>
                                                <div style={{ marginTop: '0.5rem' }}>
                                                    <a href={session.link} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'inline-flex', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>Join Meeting Room</a>
                                                </div>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-muted text-sm border p-4 rounded text-center">No upcoming live sessions scheduled.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recorded Classes Management */}
                <div className="card glass-panel" style={{ gridColumn: '1 / -1' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <PlayCircle className="text-primary" size={20} /> Recorded Classes
                    </h3>
                    <p className="text-secondary text-sm mb-4">Upload past sessions or lecture videos for students to watch anytime.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                        {/* Upload Class Form */}
                        <div style={{ backgroundColor: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Upload Video Link</h4>
                            <form onSubmit={handleUploadClass} style={{ display: 'grid', gap: '0.75rem' }}>
                                <div>
                                    <label className="label">Select Course</label>
                                    <select className="input-field" value={rcCourseId} onChange={e => setRcCourseId(e.target.value)} required>
                                        <option value="">-- Choose Course --</option>
                                        {myCourses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Class Title</label>
                                    <input type="text" className="input-field" value={rcTitle} onChange={e => setRcTitle(e.target.value)} required placeholder="e.g. Intro to Arrays" />
                                </div>
                                <div>
                                    <label className="label">Video URL (YouTube, Drive, etc.)</label>
                                    <input type="url" className="input-field" value={rcUrl} onChange={e => setRcUrl(e.target.value)} required placeholder="https://youtube.com/..." />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    <Plus size={18} /> Post Class
                                </button>
                            </form>
                        </div>
                        {/* Published Classes List */}
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Published Classes</h4>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {recordedClasses && recordedClasses.filter(rc => myCourseIds.includes(rc.courseId)).length > 0 ? (
                                    recordedClasses.filter(rc => myCourseIds.includes(rc.courseId)).map((rec) => {
                                        const cTitle = courses.find(c => c.id === rec.courseId)?.title;
                                        return (
                                            <div key={rec.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-color)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{rec.title}</span>
                                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Posted: {rec.dateAdded}</span>
                                                </div>
                                                <div className="text-sm text-secondary">Course: <strong>{cTitle}</strong></div>
                                                <div style={{ marginTop: '0.5rem' }}>
                                                    <a href={rec.url} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'inline-flex', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>Watch Video</a>
                                                </div>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-muted text-sm border p-4 rounded text-center">No recorded classes published yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Course Management */}
                <div className="card glass-panel" style={{ gridColumn: '1 / -1' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <BookOpen className="text-primary" size={20} /> Course Management
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                        {/* Add Course Form */}
                        <div style={{ backgroundColor: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Add New Course</h4>
                            <form onSubmit={handleAddCourse} style={{ display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label className="label">Course Title</label>
                                    <input type="text" className="input-field" value={courseTitle} onChange={e => setCourseTitle(e.target.value)} required placeholder="e.g. Intro to Python" />
                                </div>
                                <div>
                                    <label className="label">Your Name</label>
                                    <input type="text" className="input-field" value={tutorNameProfile} onChange={e => setTutorNameProfile(e.target.value)} required placeholder="e.g. Prof. Alan Turing" />
                                </div>
                                <div>
                                    <label className="label">Your Qualifications</label>
                                    <input type="text" className="input-field" value={tutorQuals} onChange={e => setTutorQuals(e.target.value)} required placeholder="e.g. PhD Computer Science" />
                                </div>
                                <div>
                                    <label className="label">Course Description</label>
                                    <textarea className="input-field" rows="3" value={courseDesc} onChange={e => setCourseDesc(e.target.value)} required placeholder="What will students learn?"></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    <Plus size={18} /> Publish Course
                                </button>
                            </form>
                        </div>

                        {/* Existing Courses */}
                        <div>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Active Courses</h4>
                            {courses && courses.length > 0 ? (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                                    {courses.filter(c => c.tutorName === (currentUser.name || 'Tutor')).map(course => (
                                        <div key={course.id} style={{ display: 'flex', flexDirection: 'column', padding: '1.25rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                            <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{course.title}</div>
                                            <p className="text-sm text-secondary" style={{ marginBottom: '1rem', flex: 1 }}>{course.description}</p>

                                            {course.studentsApplied && course.studentsApplied.length > 0 ? (
                                                <div style={{ marginTop: '0.5rem', backgroundColor: 'var(--bg-color)', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
                                                    <h5 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Interested Students:</h5>
                                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                        {course.studentsApplied.map((stu, i) => (
                                                            <li key={i} style={{ fontSize: '0.85rem' }}>
                                                                <span style={{ fontWeight: 600 }}>{stu.name}</span> <br />
                                                                <span style={{ color: 'var(--text-muted)' }}>Interest: {stu.interest || 'N/A'} | Ed: {stu.education || 'N/A'}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem', fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}>
                                                        Proceed to Teach Course
                                                    </button>
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 500, backgroundColor: 'var(--primary-light)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', alignSelf: 'flex-start' }}>
                                                    <Users size={14} /> 0 Students Applied
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-sm border">No active courses. Create one to get started.</p>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TutorDashboard;
