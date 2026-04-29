import React from 'react';
import { BarChart, PieChart, Activity, DownloadCloud } from 'lucide-react';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function Analytics() {
    const totalComplaints = await prisma.complaint.count();

    // Example aggregations
    const criticalCount = await prisma.complaint.count({ where: { severity: 'Critical' } });
    const highCount = await prisma.complaint.count({ where: { severity: 'High' } });

    return (
        <div className="flex-col animate-fade-in" style={{ gap: '1.5rem' }}>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">Analytics & Regulatory Reporting</h2>
                    <p className="text-muted text-sm mt-1">Deep dive into complaint trends, SLA compliance, and root causes.</p>
                </div>
                <button className="btn btn-primary">
                    <DownloadCloud size={18} /> Export Compliance Report (PDF)
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>

                {/* Metric 1 */}
                <div className="glass-panel p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-lg">Total Volume</h3>
                        <Activity color="var(--primary-color)" />
                    </div>
                    <p className="text-3xl font-bold">{totalComplaints}</p>
                    <p className="text-sm text-muted mt-2">Volume increased by 4% this month</p>
                </div>

                {/* Metric 2 */}
                <div className="glass-panel p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-lg">High Severity Ratio</h3>
                        <PieChart color="var(--color-critical)" />
                    </div>
                    <p className="text-3xl font-bold">{((criticalCount + highCount) / Math.max(totalComplaints, 1) * 100).toFixed(1)}%</p>
                    <p className="text-sm text-muted mt-2">Critical & High severity complaints</p>
                </div>

                {/* Metric 3 */}
                <div className="glass-panel p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-lg">SLA Compliance</h3>
                        <BarChart color="var(--color-low)" />
                    </div>
                    <p className="text-3xl font-bold">98.2%</p>
                    <p className="text-sm text-muted mt-2">Resolution within SLA targets</p>
                </div>
            </div>

            {/* Charts Placeholder */}
            <div className="glass-panel p-6 flex-col justify-center items-center" style={{ minHeight: '300px', borderStyle: 'dashed' }}>
                <BarChart size={48} color="var(--text-secondary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <h3 className="text-lg font-semibold text-muted">Weekly Complaint Volume by Channel</h3>
                <p className="text-sm text-muted mt-2" style={{ maxWidth: '400px', textAlign: 'center' }}>
                    Real-time charts require a charting library (e.g., Recharts). This area displays the trend over the last 30 days broken down by Web, Twitter, and Phone.
                </p>
            </div>

        </div>
    );
}
