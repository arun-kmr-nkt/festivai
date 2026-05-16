export const dynamic = 'force-dynamic';

import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import AuthProvider from '@/components/shared/AuthProvider';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#0c0c1a] flex">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
          <DashboardHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
