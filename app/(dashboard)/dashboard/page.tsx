'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { Header } from '@/components/layout/Header';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { Plus } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#1a2744]">Kanban de Leads</h1>
            <p className="text-gray-500 text-sm">Gerencie seus clientes por etapa</p>
          </div>
        </div>
        <KanbanBoard />
      </main>
      <ChatWidget />
    </div>
  );
}