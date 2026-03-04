import React, { useState } from 'react';
import { UploadCloud, FileText, Video, MessageSquare, ShieldCheck, Loader2 } from 'lucide-react';

const MaterialUpload = () => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle | summarizing | ready
    const [summary, setSummary] = useState('');

    const [chatMessage, setChatMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { role: 'ai', text: 'Hi! Im your AI Tutor. Upload a material and we can discuss it, or ask me any doubts you have regarding the topic!' }
    ]);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) processFile(droppedFile);
    };

    const processFile = (file) => {
        setFile(file);
        setStatus('summarizing');

        // Mocking an AI delay
        setTimeout(() => {
            const topic = file.name.split('.')[0] || "the document";
            setSummary(`This document, "${file.name}", covers the core principles of ${topic}. It provides a comprehensive overview of the key concepts, historical context, and practical applications related to ${topic}. The central thesis argues that mastering ${topic} requires a strong foundational understanding of its underlying mechanics.`);
            setStatus('ready');
            setChatHistory(prev => [...prev, { role: 'ai', text: `I've analyzed "${file.name}". I've generated a summary and study notes for you. Feel free to ask me questions about it!` }]);
        }, 2500);
    };

    const handleChatSubmit = (e) => {
        e.preventDefault();
        if (!chatMessage.trim()) return;

        const userMsg = chatMessage;
        setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
        setChatMessage('');

        // Mock AI response
        setTimeout(() => {
            if (file) {
                setChatHistory(prev => [...prev, { role: 'ai', text: `Based on your document "${file.name}", here is what I found about "${userMsg}": It is a key concept that explains the mechanics outlined in the material.` }]);
            } else {
                setChatHistory(prev => [...prev, { role: 'ai', text: `I can certainly help you with "${userMsg}"! Since you haven't uploaded specific material, here is a general explanation: It's an important principle that plays a core role in understanding this topic.` }]);
            }
        }, 1000);
    };

    return (
        <div className="animate-fade-in" style={{ display: 'grid', gap: '2rem' }}>
            <header>
                <h1 className="heading-1 text-gradient">AI Material Engine</h1>
                <p className="text-secondary">Upload faculty materials to generate summaries and proper notes.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2rem', alignItems: 'start' }}>

                {/* Left Col: Upload & Results */}
                <div style={{ display: 'grid', gap: '2rem' }}>

                    {/* Upload Dropzone */}
                    {status === 'idle' && (
                        <div
                            className="card glass-panel"
                            style={{ border: '2px dashed var(--primary-color)', textAlign: 'center', padding: '4rem 2rem', cursor: 'pointer', backgroundColor: 'var(--primary-light)' }}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById('fileUpload').click()}
                        >
                            <UploadCloud size={48} className="text-primary mb-4" style={{ margin: '0 auto' }} />
                            <h3 className="heading-3">Drag & Drop Materials Here</h3>
                            <p className="text-secondary mb-4">PDF, PPTX, or DOCX up to 50MB</p>
                            <div className="btn btn-primary">Browse Files</div>
                            <input
                                id="fileUpload"
                                type="file"
                                style={{ display: 'none' }}
                                onChange={(e) => { if (e.target.files[0]) processFile(e.target.files[0]) }}
                            />
                        </div>
                    )}

                    {status === 'summarizing' && (
                        <div className="card text-center" style={{ padding: '4rem 2rem' }}>
                            <Loader2 size={48} className="text-primary animate-pulse-glow" style={{ margin: '0 auto', marginBottom: '1rem', animation: 'spin 1s linear infinite' }} />
                            <h3 className="heading-3 text-gradient">AI is analyzing document...</h3>
                            <p className="text-secondary">Generating summaries and proper notes.</p>
                        </div>
                    )}

                    {status === 'ready' && (
                        <div className="animate-fade-in" style={{ display: 'grid', gap: '1.5rem' }}>
                            <div className="card glass-panel">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <ShieldCheck className="text-success" size={24} />
                                    <h3 className="heading-3 mb-0">Analysis Complete for: {file?.name}</h3>
                                </div>
                            </div>

                            <div className="card">
                                <h3 className="heading-3 mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={20} /> AI Summary & Proper Notes</h3>
                                <p style={{ lineHeight: 1.6 }}>{summary}</p>

                                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                    <button className="btn btn-secondary">Download PDF Notes</button>
                                    <button className="btn btn-secondary">Export to Notion</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Col: AI Doubt Resolution Chat */}
                <div className="card" style={{ height: '700px', display: 'flex', flexDirection: 'column' }}>
                    <h3 className="heading-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                        <MessageSquare size={20} className="text-primary" /> AI Doubt Resolution Tutor
                    </h3>

                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem', paddingRight: '0.5rem' }}>
                        {chatHistory.map((msg, i) => (
                            <div key={i} style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                backgroundColor: msg.role === 'user' ? 'var(--primary-color)' : 'var(--bg-surface-hover)',
                                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                                padding: '1rem',
                                borderRadius: 'var(--radius-lg)',
                                maxWidth: '85%',
                                borderBottomRightRadius: msg.role === 'user' ? 0 : 'var(--radius-lg)',
                                borderBottomLeftRadius: msg.role === 'ai' ? 0 : 'var(--radius-lg)',
                            }}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleChatSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Ask a doubt about the material or topic..."
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary" disabled={!chatMessage.trim()}>Send</button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default MaterialUpload;
