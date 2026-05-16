import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";
import { Lead, CreateLeadInput, LeadsQueryParams } from "@/types";

const LEADS_QUERY_KEY = ["leads"];

export function useLeads(params?: LeadsQueryParams) {
  return useQuery({
    queryKey: [...LEADS_QUERY_KEY, params],
    queryFn: () => apiClient.getLeads(params),
    staleTime: 30000,
  });
}

export function useLead(id: string | number | undefined) {
  return useQuery({
    queryKey: ["lead", id],
    queryFn: () => apiClient.getLead(id!),
    enabled: !!id,
    staleTime: 30000,
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateLeadInput) => apiClient.createLead(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}

export function useUpdateLead(id: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: Partial<CreateLeadInput>) =>
      apiClient.updateLead(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) => apiClient.deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}

export function useUpdateLeadStatus(id: string | number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status: string) => apiClient.updateLeadStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
    },
  });
}
