import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

export const metadata: Metadata = {
  title: 'CommDash - Unified Customer Complaint Dashboard',
  description: 'AI-powered 360-degree customer complaint and communication platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex" style={{ minHeight: '100vh', width: '100%' }}>
          <Sidebar />
          <main style={{ marginLeft: '260px', width: 'calc(100% - 260px)', display: 'flex', flexDirection: 'column' }}>
            <Topbar />
            <div style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
