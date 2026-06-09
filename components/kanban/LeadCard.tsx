'use client';
import { Lead, LeadStatus } from '@/types';
import { Pencil, Trash2 } from 'lucide-react';

const STATUS_COLORS: Record<LeadStatus, string> = {
  NOVO: 'bg-blue-100 text-blue-700',
  CONTATO: 'bg-yellow-100 text-yellow-700',
  NEGOCIACAO: 'bg-purple-100 text-purple-700',
  FECHADO: 'bg-green-100 text-green-700',
  PERDIDO: 'bg-red-100 text-red-700',
};

interface Props {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

export function LeadCard({ lead, onEdit, onDelete }: Props) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('leadId', lead.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition group cursor-grab active:cursor-grabbing"
    >
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-[#1a2744] text-sm">{lead.name}</h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
          <button
            draggable={false}
            onClick={(e) => { e.stopPropagation(); onEdit(lead); }}
            className="p-1 hover:text-yellow-600 transition"
          >
            <Pencil size={14} />
          </button>
          <button
            draggable={false}
            onClick={(e) => { e.stopPropagation(); onDelete(lead.id); }}
            className="p-1 hover:text-red-500 transition"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <p className="text-gray-500 text-xs mt-1">{lead.email}</p>
      {lead.phone && <p className="text-gray-500 text-xs">{lead.phone}</p>}
      {lead.notes && <p className="text-gray-400 text-xs mt-2 italic line-clamp-2">{lead.notes}</p>}
      <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[lead.status]}`}>
        {lead.status}
      </span>
    </div>
  );
}