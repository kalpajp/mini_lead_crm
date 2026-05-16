# External API Integration - Complete ✅

## Summary
The Mini Lead CRM frontend has been successfully configured to connect to your external API at `http://localhost:4000/leads`.

## Changes Made

### 1. API Client Configuration
**File**: `client/api/client.js`

**Changes**:
- Updated base URL from `/api` (local) to `http://localhost:4000` (external API)
- Added support for `VITE_API_URL` environment variable
- Added enhanced error logging for debugging
- Maintains same interface - no changes needed in components

```javascript
// Now uses:
this.baseUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";
```

### 2. Environment Configuration
**File**: `.env.example`

Created example environment file:
```
VITE_API_URL=http://localhost:4000
```

### 3. Documentation
Added comprehensive guides:
- `API_CONFIGURATION.md` - Detailed API endpoint specifications
- `EXTERNAL_API_SETUP.md` - Quick start guide for integration
- `INTEGRATION_SUMMARY.md` - This file

## How It Works

### Development Flow
```
Browser (http://localhost:5173)
         ↓
React App (client/pages/*)
         ↓
API Client (client/api/client.js)
         ↓
External API (http://localhost:4000)
```

### Automatic API URL Detection
The app automatically detects the API URL:
1. Checks for `VITE_API_URL` environment variable
2. Falls back to `http://localhost:4000` (default)
3. Logs the API URL to browser console on startup

## Getting Started

### Prerequisites
- Your API server running on `http://localhost:4000`
- API endpoints implemented as specified

### Start Development
```bash
# Terminal 1: Start your API (on port 4000)
npm run start:api
# or whatever command runs your API

# Terminal 2: Start the frontend
pnpm dev
# Opens http://localhost:5173
```

### Check Connection
Open browser DevTools Console and look for:
```
🔗 API Client initialized with baseUrl: http://localhost:4000
```

## Required API Endpoints

Your API must implement these endpoints:

### 1. **GET /leads**
- Gets all leads
- Query params: `?search=...&status=...`
- Returns: Array of Lead objects

### 2. **GET /leads/:id**
- Gets single lead by ID
- Returns: Lead object

### 3. **POST /leads**
- Creates new lead
- Body: `{ name, email, phone?, source?, status? }`
- Returns: Created Lead object (201)

### 4. **PUT /leads/:id**
- Updates lead details
- Body: `{ name?, email?, phone?, source? }`
- Returns: Updated Lead object

### 5. **PATCH /leads/:id**
- Updates lead status
- Body: `{ status }`
- Validates transitions
- Returns: Updated Lead object or error (400)

### 6. **DELETE /leads/:id**
- Deletes lead
- Returns: 204 No Content

## Data Model

### Lead Object
```javascript
{
  id: string | number,          // Unique identifier
  name: string,                 // Required
  email: string,                // Required, valid email
  phone: string,                // Optional
  status: "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST",
  source: string,               // Optional (Website, Referral, LinkedIn, etc.)
  created_at: "2025-01-01T00:00:00Z",  // ISO 8601
  updated_at: "2025-01-02T00:00:00Z"   // ISO 8601
}
```

## Status Transition Rules

The app enforces these rules (your API should too):

```
NEW
  ├─ CONTACTED (or LOST)
  │   ├─ QUALIFIED (or LOST)
  │   │   ├─ CONVERTED (terminal)
  │   │   └─ LOST (terminal)
  │   └─ LOST (terminal)
  └─ LOST (terminal)
```

**Terminal States**: CONVERTED and LOST cannot change

**Validation**:
- Backend validates all transitions
- Returns 400 if transition invalid
- Returns error message in response

## Configuration Options

### Option 1: Default (Recommended)
API runs on `http://localhost:4000` - nothing to configure

### Option 2: Environment Variable
Create `.env.local`:
```
VITE_API_URL=http://custom-api.com:4000
```

### Option 3: Production Build
```bash
VITE_API_URL=https://api.production.com pnpm build
```

## Verification Checklist

Use this checklist to verify everything works:

- [ ] API server running on http://localhost:4000
- [ ] Frontend running on http://localhost:5173
- [ ] Console shows "API Client initialized with baseUrl: http://localhost:4000"
- [ ] Network tab shows requests to http://localhost:4000
- [ ] **GET /leads** returns array of leads
- [ ] **POST /leads** creates new lead
- [ ] **PUT /leads/:id** updates lead details
- [ ] **PATCH /leads/:id** updates status (and validates transitions)
- [ ] **DELETE /leads/:id** deletes lead
- [ ] Search and filter work
- [ ] Kanban board loads leads
- [ ] Drag-and-drop transitions work

## Common Errors & Solutions

### Error: "Cannot GET /leads"
**Cause**: API server not running or wrong port
**Fix**: 
- Ensure API is running on port 4000
- Check that endpoint is `/leads` not `/api/leads`

### Error: "CORS policy: No 'Access-Control-Allow-Origin' header"
**Cause**: Your API doesn't allow CORS
**Fix**: Add CORS middleware to your API
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

### Error: "Cannot transition from X to Y"
**Cause**: Invalid status transition attempted
**Fix**: Check status transition rules above

### Error: "Network request failed"
**Cause**: API response format doesn't match expected
**Fix**: Check that response includes all required fields

### Data shows but no leads load
**Cause**: Leads array format wrong
**Fix**: Verify API returns array `[ { ... }, { ... } ]` not object

## File Structure

```
client/
├── api/
│   └── client.js              ← Updated to use http://localhost:4000
├── hooks/
│   └── useLeads.js            ← Uses client.js
└── pages/
    └── LeadsPage.jsx          ← Uses useLeads hook
    
Configuration:
├── .env.example               ← New: environment template
├── API_CONFIGURATION.md       ← New: endpoint specs
├── EXTERNAL_API_SETUP.md      ← New: setup guide
└── INTEGRATION_SUMMARY.md     ← New: this file
```

## Testing the Integration

### Quick Test
1. Start API on port 4000
2. Start frontend: `pnpm dev`
3. Navigate to `/leads`
4. Should see leads from your API

### API Test (curl)
```bash
# Test GET /leads
curl http://localhost:4000/leads

# Test POST /leads
curl -X POST http://localhost:4000/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead",
    "email": "test@example.com",
    "status": "NEW"
  }'

# Test PATCH status
curl -X PATCH http://localhost:4000/leads/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "CONTACTED"}'

# Test DELETE
curl -X DELETE http://localhost:4000/leads/1
```

## Production Deployment

### Build for Production
```bash
# Set API URL for production
VITE_API_URL=https://api.yourproduction.com pnpm build
```

### Deploy Frontend
```bash
# Built files in dist/spa
npm start  # Runs on port 3000
```

### Environment Setup
For production, set environment variable before deployment:
```bash
export VITE_API_URL=https://api.yourproduction.com
pnpm build
npm start
```

## Support & Documentation

- **API Endpoints**: See `API_CONFIGURATION.md`
- **Setup Guide**: See `EXTERNAL_API_SETUP.md`
- **Component Code**: See `client/pages/` and `client/components/`
- **API Client**: `client/api/client.js`

## What's Preserved

✅ All frontend functionality works identically:
- Leads CRUD operations
- Search and filtering
- Status transitions with validation
- Kanban board with drag-and-drop
- Form validation
- Error handling
- Toast notifications
- Responsive design

## What Changed

❌ Only the API communication:
- Removed built-in mock API
- Connected to external API
- Added environment variable support
- Enhanced error logging

## Next Steps

1. **Implement API Server** (if not already done)
   - Follow endpoint specifications in `API_CONFIGURATION.md`
   - Ensure CORS is enabled
   - Validate status transitions

2. **Start Development**
   ```bash
   pnpm dev
   ```

3. **Test Integration**
   - Follow verification checklist above
   - Test all CRUD operations
   - Test search, filter, and status transitions

4. **Deploy**
   ```bash
   VITE_API_URL=https://api.production.com pnpm build
   npm start
   ```

---

**Integration Date**: May 13, 2025  
**Status**: ✅ Ready for External API  
**API Base URL**: `http://localhost:4000`  
**Frontend Base URL**: `http://localhost:5173` (dev)
