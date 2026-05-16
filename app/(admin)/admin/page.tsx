import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const metadata = { title: 'Admin — FestivaAI' };

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || user.email !== process.env.ADMIN_EMAIL) {
    redirect('/dashboard');
  }

  const [
    { count: userCount },
    { count: projectCount },
    { count: templateCount },
    { data: recentUsers },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('templates').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('id, name, email, plan, generations_used, created_at')
      .order('created_at', { ascending: false }).limit(10),
  ]);

  return (
    <AdminDashboard
      stats={{
        users: userCount ?? 0,
        projects: projectCount ?? 0,
        templates: templateCount ?? 0,
      }}
      recentUsers={recentUsers ?? []}
    />
  );
}
