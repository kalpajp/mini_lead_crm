/**
 * In-memory database for demo (in production use a real database)
 * @type {Map<string, Object>}
 */
const leads = new Map();
let nextId = 1;

/**
 * Valid status transitions
 * @type {Object.<string, string[]>}
 */
const VALID_TRANSITIONS = {
  NEW: ["CONTACTED", "LOST"],
  CONTACTED: ["QUALIFIED", "LOST"],
  QUALIFIED: ["CONVERTED", "LOST"],
  CONVERTED: [],
  LOST: [],
};

/**
 * Initialize with sample data
 */
function initializeSampleData() {
  if (leads.size > 0) return;

  const sampleLeads = [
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

  sampleLeads.forEach((lead) => {
    leads.set(lead.id, lead);
  });

  nextId = Math.max(...Array.from(leads.keys()).map((id) => parseInt(id))) + 1;
}

initializeSampleData();

/**
 * GET /api/leads
 * @param {any} req
 * @param {any} res
 */
export const getLeads = (req, res) => {
  try {
    const { search, status } = req.query;

    let result = Array.from(leads.values());

    if (search) {
      const query = search.toLowerCase();
      result = result.filter(
        (lead) =>
          lead.name.toLowerCase().includes(query) ||
          lead.email.toLowerCase().includes(query)
      );
    }

    if (status) {
      result = result.filter((lead) => lead.status === status);
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch leads" });
  }
};

/**
 * GET /api/leads/:id
 * @param {any} req
 * @param {any} res
 */
export const getLead = (req, res) => {
  try {
    const { id } = req.params;
    const lead = leads.get(id);

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch lead" });
  }
};

/**
 * POST /api/leads
 * @param {any} req
 * @param {any} res
 */
export const createLead = (req, res) => {
  try {
    const { name, email, phone, source, status } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const id = nextId.toString();
    nextId++;

    const newLead = {
      id,
      name,
      email,
      phone: phone || undefined,
      source: source || undefined,
      status: status || "NEW",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    leads.set(id, newLead);
    res.status(201).json(newLead);
  } catch (error) {
    res.status(500).json({ message: "Failed to create lead" });
  }
};

/**
 * PUT /api/leads/:id
 * @param {any} req
 * @param {any} res
 */
export const updateLead = (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, source, status } = req.body;

    const lead = leads.get(id);
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    if (name !== undefined) lead.name = name;
    if (email !== undefined) lead.email = email;
    if (phone !== undefined) lead.phone = phone;
    if (source !== undefined) lead.source = source;
    if (status !== undefined) lead.status = status;

    lead.updated_at = new Date().toISOString();
    leads.set(id, lead);

    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: "Failed to update lead" });
  }
};

/**
 * PATCH /api/leads/:id
 * @param {any} req
 * @param {any} res
 */
export const updateLeadStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const lead = leads.get(id);
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // Validate status transition
    if (!VALID_TRANSITIONS[lead.status]?.includes(status)) {
      return res.status(400).json({
        message: `Cannot transition from ${lead.status} to ${status}`,
      });
    }

    lead.status = status;
    lead.updated_at = new Date().toISOString();
    leads.set(id, lead);

    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: "Failed to update lead status" });
  }
};

/**
 * DELETE /api/leads/:id
 * @param {any} req
 * @param {any} res
 */
export const deleteLead = (req, res) => {
  try {
    const { id } = req.params;

    if (!leads.has(id)) {
      return res.status(404).json({ message: "Lead not found" });
    }

    leads.delete(id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Failed to delete lead" });
  }
};
