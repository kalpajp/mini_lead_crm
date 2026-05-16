# External API Integration Setup

## Quick Start

Your Mini Lead CRM frontend is now configured to use an external API at `http://localhost:4000/leads`.

### Step 1: Start Your API Server
Make sure your API server is running on port 4000:

```bash
# Your API should be accessible at:
http://localhost:4000/leads
```

### Step 2: Start the Frontend
```bash
pnpm dev
# Frontend runs on http://localhost:5173
```

### Step 3: Check Console Logs
Open your browser's Developer Tools (F12) → Console tab.

You should see:
```
🔗 API Client initialized with baseUrl: http://localhost:4000
```

### Step 4: Verify API Connection
1. Navigate to http://localhost:5173/leads
2. Check the Network tab in DevTools
3. You should see requests to `http://localhost:4000/leads`
4. Leads should load from your external API

## Expected API Endpoints

Your API at `http://localhost:4000` must have these endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/leads` | Get all leads (supports ?search=... &status=...) |
| GET | `/leads/:id` | Get single lead |
| POST | `/leads` | Create new lead |
| PUT | `/leads/:id` | Update lead |
| PATCH | `/leads/:id` | Update lead status |
| DELETE | `/leads/:id` | Delete lead |

## Data Format

Your API should return Lead objects in this format:

```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "status": "NEW",
  "source": "Website",
  "created_at": "2025-01-01T00:00:00Z",
  "updated_at": "2025-01-02T00:00:00Z"
}
```

### Required Fields
- `id`: string or number
- `name`: string
- `email`: string
- `status`: "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST"
- `created_at`: ISO 8601 timestamp
- `updated_at`: ISO 8601 timestamp

### Optional Fields
- `phone`: string
- `source`: string

## Valid Status Transitions

The app enforces these transitions:
- NEW → CONTACTED or LOST
- CONTACTED → QUALIFIED or LOST
- QUALIFIED → CONVERTED or LOST
- CONVERTED → (locked)
- LOST → (locked)

Your API should validate and enforce these rules.

## Configuration Options

### Option 1: Use Default (Recommended)
Just run your API on `http://localhost:4000`:

```bash
pnpm dev  # Will auto-connect to http://localhost:4000
```

### Option 2: Use Environment Variable
Create `.env.local` in the project root:

```
VITE_API_URL=http://your-custom-api-server.com
```

Then start:
```bash
pnpm dev
```

### Option 3: Production Deployment
For production builds, set environment variable before building:

```bash
VITE_API_URL=https://api.production.com pnpm build
npm start  # Runs on port 3000 by default
```

## Common Issues

### ❌ "Cannot GET /leads" or Network Error
- Check that your API server is running on port 4000
- Verify endpoint is `/leads` not `/api/leads`
- Check browser console for exact URL being requested

### ❌ CORS Errors
Your API must allow CORS. Add this to your Express server:

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### ❌ Data not Displaying
- Check that API returns an array of objects
- Verify all required fields are present (id, name, email, status, created_at, updated_at)
- Check browser Network tab for actual response

### ❌ Status Transitions Fail
- Your API should validate status transitions
- Return 400 error if transition is invalid
- Include error message in response

## Testing Checklist

- [ ] API server running on http://localhost:4000
- [ ] Frontend running on http://localhost:5173
- [ ] Browser console shows "🔗 API Client initialized with baseUrl: http://localhost:4000"
- [ ] Network requests show requests to http://localhost:4000/leads
- [ ] Leads list loads successfully
- [ ] Can create a new lead
- [ ] Can edit a lead
- [ ] Can change lead status (respects transition rules)
- [ ] Can delete a lead
- [ ] Drag-and-drop on board works
- [ ] Search and filter work

## API Response Examples

### GET /leads
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "status": "NEW",
    "source": "Website",
    "created_at": "2025-01-01T00:00:00Z",
    "updated_at": "2025-01-02T00:00:00Z"
  },
  {
    "id": "2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1 (555) 987-6543",
    "status": "CONTACTED",
    "source": "Referral",
    "created_at": "2025-01-03T00:00:00Z",
    "updated_at": "2025-01-03T12:00:00Z"
  }
]
```

### GET /leads?search=john
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "status": "NEW",
    "source": "Website",
    "created_at": "2025-01-01T00:00:00Z",
    "updated_at": "2025-01-02T00:00:00Z"
  }
]
```

### GET /leads?status=CONTACTED
```json
[
  {
    "id": "2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1 (555) 987-6543",
    "status": "CONTACTED",
    "source": "Referral",
    "created_at": "2025-01-03T00:00:00Z",
    "updated_at": "2025-01-03T12:00:00Z"
  }
]
```

### POST /leads
Request:
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "phone": "+1 (555) 555-5555",
  "source": "LinkedIn",
  "status": "NEW"
}
```

Response (201 Created):
```json
{
  "id": "3",
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "phone": "+1 (555) 555-5555",
  "status": "NEW",
  "source": "LinkedIn",
  "created_at": "2025-01-04T08:00:00Z",
  "updated_at": "2025-01-04T08:00:00Z"
}
```

### Error Response (400 Bad Request)
```json
{
  "message": "Cannot transition from NEW to INVALID"
}
```

## Support

For detailed API documentation, see `API_CONFIGURATION.md`.

---

**Status**: ✅ Ready for external API integration  
**API Port**: 4000  
**Frontend Port**: 5173 (dev), 3000 (production)
