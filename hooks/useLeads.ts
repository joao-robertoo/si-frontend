'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Lead, LeadStatus } from '@/types';

export function useLeads() {
  const [leads, setLeads] = useState<Record<LeadStatus, Lead[]>>({
    NOVO: [], CONTATO: [], NEGOCIACAO: [], FECHADO: [], PERDIDO: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/leads');
      const grouped: Record<LeadStatus, Lead[]> = {
        NOVO: [], CONTATO: [], NEGOCIACAO: [], FECHADO: [], PERDIDO: []
      };
      res.data.forEach((lead: Lead) => {
        grouped[lead.status].push(lead);
      });
      setLeads(grouped);
    } catch {
      setError('Erro ao carregar leads');
    } finally {
      setLoading(false);
    }
  };

  const createLead = async (data: Partial<Lead>) => {
    const res = await api.post('/api/leads', data);
    await fetchLeads();
    return res.data;
  };

  const updateLead = async (id: string, data: Partial<Lead>) => {
    const res = await api.patch(`/api/leads/${id}`, data);
    await fetchLeads();
    return res.data;
  };

  const deleteLead = async (id: string) => {
    await api.delete(`/api/leads/${id}`);
    await fetchLeads();
  };

  useEffect(() => { fetchLeads(); }, []);

  return { leads, loading, error, fetchLeads, createLead, updateLead, deleteLead };
}