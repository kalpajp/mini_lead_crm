/**
 * @typedef {('NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'LOST')} LeadStatus
 */

/**
 * @typedef {Object} Lead
 * @property {string | number} id
 * @property {string} name
 * @property {string} email
 * @property {string} [phone]
 * @property {LeadStatus} status
 * @property {string} [source]
 * @property {string} created_at
 * @property {string} updated_at
 */

/**
 * @typedef {Object} CreateLeadInput
 * @property {string} name
 * @property {string} email
 * @property {string} [phone]
 * @property {string} [source]
 * @property {LeadStatus} [status]
 */

/**
 * @typedef {Object} UpdateLeadInput
 * @property {string | number} id
 * @property {string} [name]
 * @property {string} [email]
 * @property {string} [phone]
 * @property {string} [source]
 * @property {LeadStatus} [status]
 */

/**
 * @typedef {Object} LeadsQueryParams
 * @property {string} [search]
 * @property {LeadStatus} [status]
 * @property {string} [sortBy]
 * @property {'asc' | 'desc'} [order]
 */

export {};
