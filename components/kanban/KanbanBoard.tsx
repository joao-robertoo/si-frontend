'use client';
import { useState } from 'react';
import { Lead, LeadStatus } from '@/types';
import { KanbanColumn } from './KanbanColumn';
import { LeadModal } from '../leads/LeadModal';
import { useLeads } from '@/hooks/useLeads';

const STATUSES: LeadStatus[] = ['NOVO', 'CONTATO', 'NEGOCIACAO', 'FECHADO', 'PERDIDO'];

export function KanbanBoard() {
  const { leads, loading, createLead, updateLead, deleteLead } = useLeads();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<LeadStatus>('NOVO');

  const handleAdd = (status: LeadStatus) => {
    setSelectedLead(null);
    setDefaultStatus(status);
    setModalOpen(true);
  };

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead);
    setModalOpen(true);
  };

  const handleSave = async (data: Partial<Lead>) => {
    if (selectedLead) {
      await updateLead(selectedLead.id, data);
    } else {
      await createLead(data);
    }
  };

  const handleDrop = async (leadId: string, status: LeadStatus) => {
    await updateLead(leadId, { status });
  };

  if (loading) return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {STATUSES.map(s => (
        <div key={s} className="bg-gray-100 rounded-2xl p-4 min-w-[260px] w-[260px] h-48 animate-pulse" />
      ))}
    </div>
  );

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STATUSES.map(status => (
          <KanbanColumn
            key={status}
            status={status}
            leads={leads[status]}
            onEdit={handleEdit}
            onDelete={deleteLead}
            onAdd={handleAdd}
            onDrop={handleDrop}
          />
        ))}
      </div>
      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        lead={selectedLead}
        defaultStatus={defaultStatus}
      />
    </>
  );
}