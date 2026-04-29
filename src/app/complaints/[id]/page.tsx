import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, User, Mail, Phone, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { generateDraftResponse } from '@/services/ai';

export const dynamic = 'force-dynamic';

export default async function ComplaintDetails({ params }: { params: { id: string } }) {
    const complaint = await prisma.complaint.findUnique({
        where: { id: params.id },
        include: {
            customer: true,
            communications: {
                orderBy: { timestamp: 'asc' }
            }
        }
    });

    if (!complaint) return notFound();

    // Pre-generate a draft response using Gemini
    const draftResponse = await generateDraftResponse(
        { customerName: complaint.customer.name, description: complaint.description, severity: complaint.severity },
        'resolution'
    );

    return (
        <div className="flex-col animate-fade-in" style={{ gap: '1.5rem', height: '100%' }}>
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/" className="btn" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold">Complaint #{complaint.id.substring(0, 8).toUpperCase()}</h2>
                        <span className={`badge badge-${complaint.severity?.toLowerCase() || 'medium'}`}>{complaint.severity} Severity</span>
                        <span className="px-2 py-1 text-xs rounded-full" style={{ background: 'var(--surface-hover)', border: '1px solid var(--border-color)' }}>{complaint.status}</span>
                    </div>
                    <p className="text-muted text-sm mt-1">{complaint.category} • {complaint.product} • Source: {complaint.sourceChannel}</p>
                </div>

                <div className="ml-auto flex items-center gap-2 text-sm text-critical">
                    <Clock size={16} />
                    <span className="font-semibold">SLA Breach in 2 hours</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem', flex: 1, alignItems: 'flex-start' }}>

                {/* Left Column: Communications Timeline */}
                <div className="glass-panel p-6 flex-col" style={{ minHeight: '600px' }}>
                    <h3 className="font-bold text-lg mb-4">Communication Timeline</h3>

                    <div className="flex-col gap-6" style={{ overflowY: 'auto', flex: 1, paddingRight: '1rem' }}>
                        {complaint.communications.map((msg) => (
                            <div key={msg.id} className="flex gap-4">
                                <div style={{ flexShrink: 0, width: '40px', height: '40px', borderRadius: '50%', backgroundColor: msg.sender === 'Customer' ? 'var(--primary-color)' : 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: msg.sender === 'Customer' ? '#000' : 'var(--text-primary)' }}>
                                    {msg.sender === 'Customer' ? <User size={20} /> : <ShieldAlert size={20} />}
                                </div>
                                <div className="flex-col" style={{ flex: 1 }}>
                                    <div className="flex items-baseline gap-2 mb-1">
                                        <span className="font-semibold">{msg.sender === 'Customer' ? complaint.customer.name : 'Support Agent'}</span>
                                        <span className="text-xs text-muted">{new Date(msg.timestamp).toLocaleString()}</span>
                                    </div>
                                    <div className="p-4" style={{ backgroundColor: msg.sender === 'Customer' ? 'rgba(88, 166, 255, 0.1)' : 'var(--surface-color)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                                        <p style={{ whiteSpace: 'pre-wrap' }}>{msg.message}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                        <div className="flex gap-2">
                            <textarea
                                className="w-full"
                                placeholder="Type your reply..."
                                style={{ padding: '1rem', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                            />
                            <button className="btn btn-primary" style={{ padding: '0 1.5rem' }}>
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: 360 View & AI Draft panel */}
                <div className="flex-col gap-4">

                    {/* Customer 360 Frame */}
                    <div className="glass-panel p-5">
                        <h3 className="font-bold text-md mb-4 border-b border-color pb-2" style={{ borderBottom: '1px solid var(--border-color)' }}>Customer 360</h3>

                        <div className="flex items-center gap-3 mb-4">
                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), #2ea043)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: '#000', fontWeight: 'bold', fontSize: '1.2rem' }}>{complaint.customer.name.charAt(0)}</span>
                            </div>
                            <div>
                                <div className="font-semibold">{complaint.customer.name}</div>
                                <div className="text-xs text-muted">Customer since 2024</div>
                            </div>
                        </div>

                        <div className="flex-col gap-3 text-sm">
                            <div className="flex items-center gap-2"><Mail size={16} className="text-muted" /> <span>{complaint.customer.email || 'N/A'}</span></div>
                            <div className="flex items-center gap-2"><Phone size={16} className="text-muted" /> <span>{complaint.customer.phone || 'N/A'}</span></div>
                            <div className="flex items-center gap-2 text-primary font-semibold mt-2">
                                Lifetime Value: ${complaint.customer.lifetimeValue.toFixed(2)}
                            </div>
                        </div>
                    </div>

                    {/* AI Assistant Frame */}
                    <div className="glass-panel p-5" style={{ background: 'linear-gradient(180deg, rgba(88, 166, 255, 0.05) 0%, rgba(22, 27, 34, 0.8) 100%)', borderColor: 'rgba(88, 166, 255, 0.3)' }}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-md flex items-center gap-2" style={{ color: 'var(--primary-color)' }}>
                                <Sparkles size={18} /> Gen-AI Assistant
                            </h3>
                        </div>

                        <div className="mb-4">
                            <span className="text-xs text-muted block mb-1">AI Sentiment Analysis</span>
                            <span style={{ color: `var(--sentiment-${complaint.sentiment?.toLowerCase() || 'neutral'})`, fontWeight: '600' }}>{complaint.sentiment}</span>
                        </div>

                        <div className="mb-4">
                            <span className="text-xs text-muted block mb-2">Suggested Resolution Draft:</span>
                            <div className="p-3 text-sm" style={{ backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', fontStyle: 'italic', maxHeight: '150px', overflowY: 'auto' }}>
                                {draftResponse}
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button className="btn" style={{ flex: 1, fontSize: '0.8rem' }}>Use Draft</button>
                            <button className="btn" style={{ flex: 1, fontSize: '0.8rem' }}>Regenerate</button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
