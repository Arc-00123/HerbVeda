'use client';

import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function SubmitComplaint() {
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description) return;

        setLoading(true);
        try {
            const res = await fetch('/api/complaints', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    sourceChannel: 'Web',
                    description,
                }),
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            alert('Failed to submit complaint.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center" style={{ paddingTop: '2rem' }}>
            <div className="glass-panel p-6 w-full max-w-2xl animate-fade-in">
                <h2 className="text-2xl font-bold" style={{ marginBottom: '0.5rem' }}>Submit a Complaint</h2>
                <p className="text-muted text-sm" style={{ marginBottom: '2rem' }}>
                    This form simulates a customer submitting a ticket. It will hit our ingestion API and trigger Gemini AI analysis.
                </p>

                <form onSubmit={handleSubmit} className="flex-col gap-4">
                    <div className="flex-col gap-2">
                        <label className="font-semibold text-sm">Describe your issue in detail</label>
                        <textarea
                            className="glass-panel"
                            style={{ padding: '1rem', minHeight: '150px', resize: 'vertical', width: '100%', outline: 'none', color: 'var(--text-primary)', backgroundColor: 'transparent' }}
                            placeholder="E.g., I have been overcharged for the last two months and the app keeps crashing..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading || !description}
                        style={{ alignSelf: 'flex-start', padding: '0.75rem 2rem' }}
                    >
                        {loading ? <><Loader2 className="animate-spin" size={20} /> Processing via AI...</> : <><Send size={20} /> Submit Complaint</>}
                    </button>
                </form>

                {result && (
                    <div className="glass-panel p-4 animate-fade-in" style={{ marginTop: '2rem', backgroundColor: 'rgba(63, 185, 80, 0.05)' }}>
                        <h3 className="font-bold text-lg" style={{ color: 'var(--color-low)', marginBottom: '1rem' }}>Processing Complete!</h3>

                        <div className="flex gap-4" style={{ marginBottom: '1rem' }}>
                            <div>
                                <span className="text-xs text-muted block text-uppercase">AI Category</span>
                                <span className="font-semibold">{result.aiAnalysis?.category}</span>
                            </div>
                            <div>
                                <span className="text-xs text-muted block text-uppercase">AI Sentiment</span>
                                <span className="badge badge-low" style={{ background: 'transparent' }}>{result.aiAnalysis?.sentiment}</span>
                            </div>
                            <div>
                                <span className="text-xs text-muted block text-uppercase">AI Severity</span>
                                <span className="badge badge-high" style={{ background: 'transparent' }}>{result.aiAnalysis?.severity}</span>
                            </div>
                        </div>

                        <div>
                            <span className="text-xs text-muted block text-uppercase mb-1">Key Issues Extracted:</span>
                            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                {result.aiAnalysis?.keyIssues?.map((issue: string, idx: number) => (
                                    <li key={idx}>{issue}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
