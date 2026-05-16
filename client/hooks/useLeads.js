import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/api/client";

const LEADS_QUERY_KEY = ["leads"];

/**
 * Hook to fetch all leads with optional filtering
 * @param {Object} [params]
 * @returns {any}
 */
export function useLeads(params) {
  return useQuery({
    queryKey: [...LEADS_QUERY_KEY, params],
    queryFn: () => apiClient.getLeads(params),
    staleTime: 30000,
    retry: (failureCount, error) => {
      // Retry up to 3 times with exponential backoff
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

/**
 * Hook to fetch a single lead by ID
 * @param {string | number | undefined} id
 * @returns {any}
 */
export function useLead(id) {
  return useQuery({
    queryKey: ["lead", id],
    queryFn: () => apiClient.getLead(id),
    enabled: !!id,
    staleTime: 30000,
  });
}

/**
 * Hook to create a new lead
 * @returns {any}
 */
export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input) => apiClient.createLead(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}

/**
 * Hook to update a lead
 * @param {string | number} id
 * @returns {any}
 */
export function useUpdateLead(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input) => apiClient.updateLead(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
    },
  });
}

/**
 * Hook to delete a lead
 * @returns {any}
 */
export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiClient.deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
    },
  });
}

/**
 * Hook to update lead status
 * @param {string | number} id
 * @returns {any}
 */
export function useUpdateLeadStatus(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status) => apiClient.updateLeadStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
    },
  });
}
