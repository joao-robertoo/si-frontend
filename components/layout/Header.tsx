'use client';
import { useAuth } from '@/hooks/useAuth';

export function Header() {
  const { logout, user } = useAuth();

  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-yellow-600">SI</span>
        <span className="text-lg font-semibold text-[#1a2744]">Soluções Imobiliárias</span>
      </div>
      <div className="flex items-center gap-4">
        <span suppressHydrationWarning className="text-gray-600 text-sm">Olá, {user?.name}</span>
        <button
          onClick={logout}
          className="bg-[#1a2744] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#2a3754] transition"
        >
          Sair
        </button>
      </div>
    </header>
  );
}