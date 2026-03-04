import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useSchedule } from '../../context/ScheduleContext';

const mockPerformanceData = [
    { topic: 'Calculus', score: 85 },
    { topic: 'Physics', score: 60 },
    { topic: 'History', score: 92 },
    { topic: 'Literature', score: 78 },
    { topic: 'Chemistry', score: 45 },
];

const mockProgressData = [
    { name: 'Mon', hours: 2 },
    { name: 'Tue', hours: 3.5 },
    { name: 'Wed', hours: 1 },
    { name: 'Thu', hours: 4 },
    { name: 'Fri', hours: 2.5 },
    { name: 'Sat', hours: 5 },
    { name: 'Sun', hours: 3 },
];

const AnalyticsDashboard = () => {
    const { deadlines } = useSchedule();

    // Map deadlines to performance data. Base 50 score, add random variation or based on difficulty
    const dynamicPerformanceData = deadlines.length > 0 ? deadlines.map(d => ({
        topic: d.title.substring(0, 15),
        score: d.difficulty === 'High' ? 40 : (d.difficulty === 'Medium' ? 65 : 85)
    })) : mockPerformanceData;

    // Determine Weakness and Strength dynamically
    const weakest = dynamicPerformanceData.reduce((prev, current) => (prev.score < current.score) ? prev : current, dynamicPerformanceData[0] || { topic: 'None', score: 0 });
    const strongest = dynamicPerformanceData.reduce((prev, current) => (prev.score > current.score) ? prev : current, dynamicPerformanceData[0] || { topic: 'None', score: 0 });

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
            <header>
                <h1 className="heading-1 text-gradient">Performance Analytics</h1>
                <p className="text-secondary">Monitor your sub-topic strengths and weaknesses.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>

                {/* Weaknesses vs Strengths Radar */}
                <div className="card glass-panel">
                    <h3 className="heading-3 mb-4">Topic Mastery</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={dynamicPerformanceData}>
                                <PolarGrid stroke="var(--border-color)" />
                                <PolarAngleAxis dataKey="topic" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text-muted)' }} />
                                <Radar name="Score" dataKey="score" stroke="var(--primary-color)" fill="var(--primary-color)" fillOpacity={0.5} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}
                                    itemStyle={{ color: 'var(--text-primary)' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <div style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600 }}>
                            Weak Area Focus: {weakest.topic}
                        </div>
                        <div style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600 }}>
                            Strength: {strongest.topic}
                        </div>
                    </div>
                </div>

                {/* Study Hours Bar Chart */}
                <div className="card glass-panel">
                    <h3 className="heading-3 mb-4">Study Volume (Last 7 Days)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockProgressData}>
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'var(--bg-surface-hover)' }}
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}
                                />
                                <Bar dataKey="hours" fill="var(--secondary-color)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AnalyticsDashboard;
