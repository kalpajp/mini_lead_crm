import { Lead, CreateLeadInput, UpdateLeadInput, LeadsQueryParams } from "@/types";

class ApiClient {
  private baseUrl = "/api";

  async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `API error: ${response.status}`);
    }

    return response.json();
  }

  // Leads endpoints
  async getLeads(params?: LeadsQueryParams): Promise<Lead[]> {
    const query = new URLSearchParams();
    if (params?.search) query.append("search", params.search);
    if (params?.status) query.append("status", params.status);
    if (params?.sortBy) query.append("sortBy", params.sortBy);
    if (params?.order) query.append("order", params.order);

    const queryString = query.toString();
    const endpoint = queryString ? `/leads?${queryString}` : "/leads";
    return this.request<Lead[]>(endpoint);
  }

  async getLead(id: string | number): Promise<Lead> {
    return this.request<Lead>(`/leads/${id}`);
  }

  async createLead(input: CreateLeadInput): Promise<Lead> {
    return this.request<Lead>("/leads", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }

  async updateLead(id: string | number, input: Partial<CreateLeadInput>): Promise<Lead> {
    return this.request<Lead>(`/leads/${id}`, {
      method: "PUT",
      body: JSON.stringify(input),
    });
  }

  async deleteLead(id: string | number): Promise<void> {
    await this.request<void>(`/leads/${id}`, {
      method: "DELETE",
    });
  }

  async updateLeadStatus(
    id: string | number,
    status: string
  ): Promise<Lead> {
    return this.request<Lead>(`/leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  }
}

export const apiClient = new ApiClient();
