import { mockApi } from "@/api/mockData";

/**
 * Centralized API client for all HTTP requests
 * Uses external API configured via VITE_API_URL environment variable
 * Falls back to mock data if API is unavailable
 * For development: http://localhost:4000
 * For production: configure VITE_API_URL environment variable
 */
class ApiClient {
  constructor() {
    // Determine API base URL based on environment
    let baseUrl = import.meta.env.VITE_API_URL;

    // If no environment variable, determine based on current location
    if (!baseUrl) {
      // In development (localhost), use localhost:4000
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        baseUrl = "http://localhost:4000";
      } else {
        // In production/deployed environment, use same domain + /api
        const protocol = window.location.protocol;
        const host = window.location.host;
        baseUrl = `${protocol}//${host}/api`;
      }
    }

    this.baseUrl = baseUrl;
    this.useMockData = false;
    console.log("🔗 API Client initialized with baseUrl:", this.baseUrl);
  }

  /**
   * Make a request to the API
   * Falls back to mock data if API is unavailable
   * @param {string} endpoint
   * @param {RequestInit} [options]
   * @returns {Promise<any>}
   */
  async request(endpoint, options) {
    const url = `${this.baseUrl}${endpoint}`;
    try {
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
    } catch (error) {
      // Enhanced error message for debugging
      console.error(`API request failed for ${url}:`, error);

      // If API fails, use mock data instead
      if (!this.useMockData) {
        this.useMockData = true;
        console.warn("⚠️  Switching to mock data (API unavailable)");
        console.log("💡 To use a real API:");
        console.log("   1. Set VITE_API_URL environment variable, or");
        console.log("   2. Run your API on http://localhost:4000");
      }

      // Try to route to mock API methods
      throw error;
    }
  }

  /**
   * Get all leads
   * @param {Object} [params]
   * @param {string} [params.search]
   * @param {string} [params.status]
   * @param {string} [params.sortBy]
   * @param {string} [params.order]
   * @returns {Promise<Array>}
   */
  async getLeads(params) {
    try {
      const query = new URLSearchParams();
      if (params?.search) query.append("search", params.search);
      if (params?.status) query.append("status", params.status);
      if (params?.sortBy) query.append("sortBy", params.sortBy);
      if (params?.order) query.append("order", params.order);

      const queryString = query.toString();
      const endpoint = queryString ? `/leads?${queryString}` : `/leads`;
      return await this.request(endpoint);
    } catch (error) {
      // Fall back to mock data
      return mockApi.getLeads(params);
    }
  }

  /**
   * Get a single lead
   * @param {string | number} id
   * @returns {Promise<Object>}
   */
  async getLead(id) {
    try {
      return await this.request(`/leads/${id}`);
    } catch (error) {
      return mockApi.getLead(id);
    }
  }

  /**
   * Create a new lead
   * @param {Object} input
   * @returns {Promise<Object>}
   */
  async createLead(input) {
    try {
      return await this.request("/leads", {
        method: "POST",
        body: JSON.stringify(input),
      });
    } catch (error) {
      return mockApi.createLead(input);
    }
  }

  /**
   * Update a lead
   * @param {string | number} id
   * @param {Object} input
   * @returns {Promise<Object>}
   */
  async updateLead(id, input) {
    try {
      return await this.request(`/leads/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
      });
    } catch (error) {
      return mockApi.updateLead(id, input);
    }
  }

  /**
   * Delete a lead
   * @param {string | number} id
   * @returns {Promise<void>}
   */
  async deleteLead(id) {
    try {
      await this.request(`/leads/${id}`, {
        method: "DELETE",
      });
    } catch (error) {
      return mockApi.deleteLead(id);
    }
  }

  /**
   * Update lead status with validation
   * @param {string | number} id
   * @param {string} status
   * @returns {Promise<Object>}
   */
  async updateLeadStatus(id, status) {
    try {
      return await this.request(`/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    } catch (error) {
      return mockApi.updateLeadStatus(id, status);
    }
  }
}

export const apiClient = new ApiClient();
