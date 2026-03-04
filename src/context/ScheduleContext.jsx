import React, { createContext, useContext, useState } from 'react';
import { addDays, format, isBefore, parseISO } from 'date-fns';

const ScheduleContext = createContext();

export const useSchedule = () => useContext(ScheduleContext);

export const ScheduleProvider = ({ children }) => {
    const [deadlines, setDeadlines] = useState([]);
    const [studyHours, setStudyHours] = useState(2); // default 2 hours/day
    const [generatedSchedule, setGeneratedSchedule] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [courses, setCourses] = useState([
        { id: 1, title: 'Advanced Calculus', description: 'Master differential equations and integrals', tutorName: 'Dr. Jane Smith', tutorQuals: 'PhD Mathematics', studentsApplied: [] },
        { id: 2, title: 'Physics 101', description: 'Mechanics and Thermodynamics', tutorName: 'Prof. Alan Turing', tutorQuals: 'MSc Physics', studentsApplied: [] }
    ]);
    const [tutorNotifications, setTutorNotifications] = useState([]);

    // Doubts Store: { id, courseId, studentName, studentEmail, text, reply, date }
    const [doubts, setDoubts] = useState([]);

    // Live Sessions Store: { id, courseId, topic, date, time, link }
    const [liveSessions, setLiveSessions] = useState([]);

    const clearSchedule = () => {
        setGeneratedSchedule([]);
        setDeadlines([]); // Optional: Also clear the parent deadlines if the term is over.
    };

    const addDeadline = (title, dateStr, difficulty) => {
        setDeadlines(prev => [...prev, { id: Date.now(), title, date: dateStr, difficulty, approvalStatus: 'Pending' }]);
    };

    const removeDeadline = (id) => {
        setDeadlines(prev => prev.filter(d => d.id !== id));
    };

    const updateApprovalStatus = (deadlineId, status) => {
        setDeadlines(prev => prev.map(d => {
            if (d.id === deadlineId) {
                setNotifications(nPrev => [
                    ...nPrev,
                    { id: Date.now(), message: `Tutor has ${status.toLowerCase()} your schedule for: ${d.title}`, type: status === 'Accepted' ? 'success' : 'error' }
                ]);
                return { ...d, approvalStatus: status };
            }
            return d;
        }));
    };

    const clearNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const addCourse = (title, description, tutorName, tutorQuals) => {
        setCourses(prev => [...prev, { id: Date.now(), title, description, tutorName, tutorQuals, studentsApplied: [] }]);
    };

    const applyForCourse = (courseId, studentObj) => {
        setCourses(prev => prev.map(c => {
            if (c.id === courseId) {
                // Add to tutor notifications
                setTutorNotifications(nPrev => [
                    ...nPrev,
                    { id: Date.now(), message: `Student ${studentObj.name} was interested in learning this course: ${c.title}`, type: 'info' }
                ]);
                return { ...c, studentsApplied: [...c.studentsApplied, studentObj] };
            }
            return c;
        }));
    };

    const clearTutorNotification = (id) => {
        setTutorNotifications(prev => prev.filter(n => n.id !== id));
    };

    const addDoubt = (courseId, studentName, studentEmail, text) => {
        setDoubts(prev => [...prev, {
            id: Date.now(),
            courseId,
            studentName,
            studentEmail,
            text,
            reply: null,
            date: format(new Date(), 'yyyy-MM-dd HH:mm')
        }]);
    };

    const replyToDoubt = (doubtId, replyText) => {
        setDoubts(prev => prev.map(d =>
            d.id === doubtId ? { ...d, reply: replyText } : d
        ));
    };

    const addLiveSession = (courseId, topic, date, time, link) => {
        setLiveSessions(prev => [...prev, {
            id: Date.now(),
            courseId,
            topic,
            date,
            time,
            link
        }]);
    };

    // Mock Scheduling Algorithm
    const generateSchedule = () => {
        let sched = [];
        const today = new Date();
        const currentUser = JSON.parse(localStorage.getItem('eduai_active_user') || '{}');

        // 1. Generate schedule from targeted Deadlines
        if (deadlines && deadlines.length > 0) {
            deadlines.forEach(deadline => {
                const targetDate = parseISO(deadline.date);
                // Generate some mock study sessions leading up to the deadline
                let daysPrior = deadline.difficulty === 'High' ? 7 : (deadline.difficulty === 'Medium' ? 4 : 2);

                for (let i = daysPrior; i > 0; i--) {
                    const sessionDate = addDays(targetDate, -i);
                    if (isBefore(sessionDate, today)) continue; // skip past dates

                    sched.push({
                        id: `${deadline.id}-${i}`,
                        deadlineId: deadline.id,
                        title: `Study for: ${deadline.title}`,
                        date: format(sessionDate, 'yyyy-MM-dd'),
                        duration: deadline.difficulty === 'High' ? Math.ceil(studyHours * 1.5) : studyHours,
                        completed: false,
                        isCramping: i <= 2 && deadline.difficulty === 'High', // Mark days close to hard exams
                        type: 'deadline'
                    });
                }
            });
        }

        // 2. Generate schedule from Applied Courses
        if (courses && courses.length > 0 && currentUser.email) {
            courses.forEach(course => {
                const hasApplied = course.studentsApplied.some(s => s.email === currentUser.email);
                if (hasApplied) {
                    // For active courses, add a recurring study session (e.g., 3 days ahead)
                    for (let i = 1; i <= 3; i++) {
                        const sessionDate = addDays(today, i);
                        sched.push({
                            id: `course-${course.id}-${i}`,
                            courseId: course.id,
                            title: `Course Study: ${course.title}`,
                            date: format(sessionDate, 'yyyy-MM-dd'),
                            duration: studyHours, // standard study hours for course review
                            completed: false,
                            isCramping: false,
                            type: 'course'
                        });
                    }
                }
            });
        }

        setGeneratedSchedule(sched.sort((a, b) => new Date(a.date) - new Date(b.date)));
    };

    // Mark session complete
    const toggleSessionComplete = (sessionId) => {
        setGeneratedSchedule(prev => prev.map(s =>
            s.id === sessionId ? { ...s, completed: !s.completed } : s
        ));
    };

    return (
        <ScheduleContext.Provider value={{
            deadlines,
            addDeadline,
            removeDeadline,
            studyHours,
            setStudyHours,
            generateSchedule,
            generatedSchedule,
            toggleSessionComplete,
            updateApprovalStatus,
            notifications,
            clearNotification,
            courses,
            addCourse,
            applyForCourse,
            tutorNotifications,
            clearTutorNotification,
            clearSchedule,
            doubts,
            addDoubt,
            replyToDoubt,
            liveSessions,
            addLiveSession
        }}>
            {children}
        </ScheduleContext.Provider>
    );
};
