'use client';
import { useState } from 'react';
import { Lead, LeadStatus } from '@/types';
import { LeadCard } from './LeadCard';

interface KanbanColumnProps {
  status: LeadStatus;
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  onAdd: (status: LeadStatus) => void;
  onDrop: (leadId: string, status: LeadStatus) => void;
}

const STATUS_LABELS: Record<LeadStatus, string> = {
  NOVO: 'Novo',
  CONTATO: 'Contato',
  NEGOCIACAO: 'Negociação',
  FECHADO: 'Fechado',
  PERDIDO: 'Perdido',
};

const STATUS_COLORS: Record<LeadStatus, string> = {
  NOVO: 'bg-blue-500',
  CONTATO: 'bg-yellow-500',
  NEGOCIACAO: 'bg-purple-500',
  FECHADO: 'bg-green-500',
  PERDIDO: 'bg-red-500',
};

export function KanbanColumn({ status, leads, onEdit, onDelete, onAdd, onDrop }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  return (
    <div
      className={`flex flex-col rounded-xl min-w-[220px] w-full transition-colors ${isDragOver ? 'bg-blue-50 ring-2 ring-blue-300' : 'bg-gray-100'}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        const leadId = e.dataTransfer.getData('leadId');
        if (leadId) onDrop(leadId, status);
      }}
    >
      <div className="flex items-center gap-2 p-3 border-b border-gray-200">
        <span className={`w-2.5 h-2.5 rounded-full ${STATUS_COLORS[status]}`} />
        <span className="font-semibold text-sm text-[#1a2744]">{STATUS_LABELS[status]}</span>
        <span className="ml-auto bg-gray-200 text-gray-600 text-xs rounded-full px-2 py-0.5">
          {leads.length}
        </span>
        <button
          onClick={() => onAdd(status)}
          className="ml-2 text-gray-400 hover:text-[#1a2744] text-lg font-bold leading-none"
          title="Adicionar lead"
        >
          +
        </button>
      </div>
      <div className="flex flex-col gap-2 p-3 min-h-[120px]">
        {leads.map(lead => (
          <LeadCard key={lead.id} lead={lead} onEdit={onEdit} onDelete={onDelete} />
        ))}
        {leads.length === 0 && (
          <p className="text-gray-400 text-xs text-center pt-4">Sem leads aqui</p>
        )}
      </div>
    </div>
  );
}