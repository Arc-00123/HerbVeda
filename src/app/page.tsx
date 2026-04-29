import React from 'react';
import Link from 'next/link';
import { TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const complaints = await prisma.complaint.findMany({
    orderBy: { createdAt: 'desc' },
    include: { customer: true },
    take: 10,
  });

  const totalActive = await prisma.complaint.count({ where: { status: { not: 'Resolved' } } });
  const totalResolved = await prisma.complaint.count({ where: { status: 'Resolved' } });

  return (
    <div className="flex-col gap-4 animate-fade-in" style={{ gap: '2rem' }}>

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Dashboard Overview</h2>
          <p className="text-muted text-sm">Real-time metrics on customer complaints and AI insights.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/submit" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            Simulate New Complaint
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <MetricCard title="Active Complaints" value={String(totalActive)} trend="+12% this week" icon={<AlertTriangle size={24} color="var(--color-critical)" />} />
        <MetricCard title="Avg Resolution Time" value="4.2 hrs" trend="-15% vs last month" icon={<Clock size={24} color="var(--color-medium)" />} />
        <MetricCard title="Resolved Complaints" value={String(totalResolved)} trend="+5% vs yesterday" icon={<CheckCircle size={24} color="var(--color-low)" />} />
        <MetricCard title="AI Auto-Drafted" value="92%" trend="Stable" icon={<TrendingUp size={24} color="var(--primary-color)" />} />
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>

        {/* Recent Complaints Table */}
        <div className="glass-panel p-6">
          <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
            <h3 className="font-bold text-lg">Recent Escalations</h3>
            <span className="text-sm text-muted cursor-pointer hover:text-primary">View All</span>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Customer</th>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Category</th>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Severity</th>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Sentiment</th>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Status</th>
                <th style={{ padding: '1rem 0', fontWeight: '500' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)' }}>No complaints found.</td>
                </tr>
              ) : complaints.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s ease' }} className="hover:bg-surface-hover">
                  <td style={{ padding: '1rem 0' }} className="font-medium">{row.customer.name}</td>
                  <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{row.category || 'Unknown'}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span className={`badge badge-${row.severity?.toLowerCase() || 'medium'}`}>{row.severity || 'Medium'}</span>
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{ color: `var(--sentiment-${row.sentiment?.toLowerCase() || 'neutral'})`, fontWeight: '600', fontSize: '0.875rem' }}>{row.sentiment || 'Neutral'}</span>
                  </td>
                  <td style={{ padding: '1rem 0' }}>{row.status}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <Link href={`/complaints/${row.id}`} className="text-sm text-primary hover:underline">View 360</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Sentiment Trend or Quick Actions */}
        <div className="glass-panel p-6 flex-col gap-4">
          <h3 className="font-bold text-lg">AI Sentiment Overview</h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
            <SentimentBar label="Positive" percentage={65} color="var(--sentiment-positive)" />
            <SentimentBar label="Neutral" percentage={20} color="var(--sentiment-neutral)" />
            <SentimentBar label="Negative" percentage={15} color="var(--sentiment-negative)" />
          </div>
          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <p className="text-sm text-muted" style={{ marginBottom: '1rem' }}>Gen-AI has identified a 15% drop in negative sentiment across all channels.</p>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>AI Root Cause Analysis</button>
          </div>
        </div>

      </div>
    </div>
  );
}

const MetricCard = ({ title, value, trend, icon }: { title: string, value: string, trend: string, icon: React.ReactNode }) => (
  <div className="glass-panel p-6 flex-col" style={{ gap: '1rem' }}>
    <div className="flex justify-between items-center">
      <span className="text-muted font-medium text-sm">{title}</span>
      <div style={{ padding: '0.5rem', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--border-radius-md)' }}>
        {icon}
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-bold" style={{ marginBottom: '0.25rem' }}>{value}</h3>
      <span className="text-xs text-muted">{trend}</span>
    </div>
  </div>
);

const SentimentBar = ({ label, percentage, color }: { label: string, percentage: number, color: string }) => (
  <div className="flex-col" style={{ gap: '0.5rem' }}>
    <div className="flex justify-between text-sm font-medium">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-hover)', borderRadius: '4px', overflow: 'hidden' }}>
      <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: color, borderRadius: '4px' }}></div>
    </div>
  </div>
);
