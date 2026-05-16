/**
 * Mock data for development and testing
 * Used as fallback when API is not available
 */

export const mockLeads = [
  {
    id: "1",
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    status: "NEW",
    source: "Website",
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 (555) 234-5678",
    status: "CONTACTED",
    source: "Referral",
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Mike Davis",
    email: "mike@example.com",
    phone: "+1 (555) 345-6789",
    status: "QUALIFIED",
    source: "LinkedIn",
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Emily Wilson",
    email: "emily@example.com",
    phone: "+1 (555) 456-7890",
    status: "CONVERTED",
    source: "Website",
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Robert Brown",
    email: "robert@example.com",
    phone: "+1 (555) 567-8901",
    status: "LOST",
    source: "Cold Call",
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Jennifer Garcia",
    email: "jennifer@example.com",
    phone: "+1 (555) 678-9012",
    status: "NEW",
    source: "Email",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

/**
 * Mock in-memory database for development
 * Persists during dev session
 */
let leadsDb = [...mockLeads];

export const mockApi = {
  /**
   * Get all leads with optional filtering
   * @param {Object} params
   * @returns {Promise<Array>}
   */
  async getLeads(params) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    let results = [...leadsDb];

    if (params?.search) {
      const query = params.search.toLowerCase();
      results = results.filter(
        (lead) =>
          lead.name.toLowerCase().includes(query) ||
          lead.email.toLowerCase().includes(query)
      );
    }

    if (params?.status) {
      results = results.filter((lead) => lead.status === params.status);
    }

    return results;
  },

  /**
   * Get single lead by ID
   * @param {string | number} id
   * @returns {Promise<Object>}
   */
  async getLead(id) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const lead = leadsDb.find((l) => l.id.toString() === id.toString());
    if (!lead) throw new Error("Lead not found");
    return lead;
  },

  /**
   * Create new lead
   * @param {Object} input
   * @returns {Promise<Object>}
   */
  async createLead(input) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const newId = Math.max(...leadsDb.map((l) => parseInt(l.id))) + 1;
    const newLead = {
      id: newId.toString(),
      ...input,
      status: input.status || "NEW",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    leadsDb.push(newLead);
    return newLead;
  },

  /**
   * Update lead
   * @param {string | number} id
   * @param {Object} input
   * @returns {Promise<Object>}
   */
  async updateLead(id, input) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const lead = leadsDb.find((l) => l.id.toString() === id.toString());
    if (!lead) throw new Error("Lead not found");
    
    Object.assign(lead, input, { updated_at: new Date().toISOString() });
    return lead;
  },

  /**
   * Update lead status
   * @param {string | number} id
   * @param {string} status
   * @returns {Promise<Object>}
   */
  async updateLeadStatus(id, status) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const lead = leadsDb.find((l) => l.id.toString() === id.toString());
    if (!lead) throw new Error("Lead not found");
    
    // Validate transition
    const validTransitions = {
      NEW: ["CONTACTED", "LOST"],
      CONTACTED: ["QUALIFIED", "LOST"],
      QUALIFIED: ["CONVERTED", "LOST"],
      CONVERTED: [],
      LOST: [],
    };

    if (!validTransitions[lead.status]?.includes(status)) {
      throw new Error(`Cannot transition from ${lead.status} to ${status}`);
    }

    lead.status = status;
    lead.updated_at = new Date().toISOString();
    return lead;
  },

  /**
   * Delete lead
   * @param {string | number} id
   * @returns {Promise<void>}
   */
  async deleteLead(id) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = leadsDb.findIndex((l) => l.id.toString() === id.toString());
    if (index === -1) throw new Error("Lead not found");
    leadsDb.splice(index, 1);
  },

  /**
   * Reset to mock data (for testing)
   */
  reset() {
    leadsDb = [...mockLeads];
  },
};
