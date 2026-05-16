export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST";

export interface Lead {
  id: string | number;
  name: string;
  email: string;
  phone?: string;
  status: LeadStatus;
  source?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateLeadInput {
  name: string;
  email: string;
  phone?: string;
  source?: string;
  status?: LeadStatus;
}

export interface UpdateLeadInput extends Partial<CreateLeadInput> {
  id: string | number;
}

export interface LeadsQueryParams {
  search?: string;
  status?: LeadStatus;
  sortBy?: string;
  order?: "asc" | "desc";
}
