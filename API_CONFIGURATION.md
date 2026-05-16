# External API Configuration

## Overview
The Mini Lead CRM is now configured to connect to an external API at `http://localhost:4000` instead of using the built-in mock API.

## API Setup

### Base URL
- **Development**: `http://localhost:4000`
- **Production**: Set via `VITE_API_URL` environment variable

### Required Endpoints
Your external API should provide the following endpoints:

#### 1. Get All Leads
```
GET /leads
Query Parameters:
  - search (optional): Search by name or email
  - status (optional): Filter by status (NEW, CONTACTED, QUALIFIED, CONVERTED, LOST)
  - sortBy (optional): Sort field
  - order (optional): asc or desc

Response (200 OK):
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

#### 2. Get Single Lead
```
GET /leads/:id

Response (200 OK):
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

#### 3. Create Lead
```
POST /leads
Content-Type: application/json

Request Body:
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 (555) 987-6543",
  "source": "LinkedIn",
  "status": "NEW"
}

Response (201 Created):
{
  "id": "2",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 (555) 987-6543",
  "status": "NEW",
  "source": "LinkedIn",
  "created_at": "2025-01-03T00:00:00Z",
  "updated_at": "2025-01-03T00:00:00Z"
}
```

#### 4. Update Lead
```
PUT /leads/:id
Content-Type: application/json

Request Body (all fields optional):
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "phone": "+1 (555) 987-6543",
  "source": "Referral"
}

Response (200 OK):
{
  "id": "2",
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "phone": "+1 (555) 987-6543",
  "status": "NEW",
  "source": "Referral",
  "created_at": "2025-01-03T00:00:00Z",
  "updated_at": "2025-01-03T12:00:00Z"
}
```

#### 5. Update Lead Status
```
PATCH /leads/:id
Content-Type: application/json

Request Body:
{
  "status": "CONTACTED"
}

Response (200 OK):
{
  "id": "2",
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "phone": "+1 (555) 987-6543",
  "status": "CONTACTED",
  "source": "Referral",
  "created_at": "2025-01-03T00:00:00Z",
  "updated_at": "2025-01-03T12:30:00Z"
}

Error Response (400 Bad Request):
{
  "message": "Cannot transition from NEW to INVALID_STATUS"
}
```

#### 6. Delete Lead
```
DELETE /leads/:id

Response (204 No Content)
```

## Data Model

### Lead Object
```javascript
{
  id: string | number,
  name: string,              // Required
  email: string,             // Required, valid email format
  phone: string,             // Optional
  status: LeadStatus,        // Required: NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
  source: string,            // Optional: Website, Referral, LinkedIn, etc.
  created_at: string,        // ISO 8601 format
  updated_at: string         // ISO 8601 format
}
```

### Valid Status Values
- `NEW` - New lead, not yet contacted
- `CONTACTED` - Initial contact made
- `QUALIFIED` - Qualified as potential customer
- `CONVERTED` - Converted to customer
- `LOST` - Lost opportunity

## Status Transition Rules

The app enforces these transition rules at the UI level. Your API should also validate these:

```
NEW
├─ CONTACTED (can also move to LOST)
│  ├─ QUALIFIED (can also move to LOST)
│  │  ├─ CONVERTED (terminal - no changes)
│  │  └─ LOST (terminal - no changes)
│  └─ LOST (terminal)
└─ LOST (terminal)
```

## CORS Configuration

Your API must allow CORS requests from the frontend domain:

```javascript
// Express Example
const cors = require('cors');

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:8080'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
```

## Error Responses

All errors should return appropriate HTTP status codes:

| Status | Meaning | Example |
|--------|---------|---------|
| 400 | Bad Request | Invalid email, invalid transition |
| 404 | Not Found | Lead doesn't exist |
| 500 | Server Error | Database error |

Error response format:
```json
{
  "message": "Error description here"
}
```

## Configuration

### Development
1. Start your API server on `http://localhost:4000`
2. Run the frontend: `pnpm dev`
3. The frontend will automatically connect to `http://localhost:4000`

### Using Environment Variables
Create a `.env.local` file:
```
VITE_API_URL=http://your-api-server.com
```

Then start the dev server:
```bash
pnpm dev
```

## Testing the Integration

1. Check browser console for API logs
2. Open DevTools Network tab to see API requests
3. Verify responses match the expected format
4. Test creating, updating, and deleting leads

## Troubleshooting

### CORS Errors
- Ensure your API has CORS enabled
- Check that the origin is in the whitelist
- Verify Content-Type headers are set correctly

### API Not Responding
- Check that the API server is running on `http://localhost:4000`
- Verify the API URL in browser console logs
- Check Network tab for failed requests

### Data Not Loading
- Verify API response format matches expected Lead object
- Check that all required fields are present
- Look for validation errors in network response

### Status Transitions Not Working
- Verify the current status can transition to the new status
- Check API response for error messages
- Ensure backend validates transitions correctly

## API Client Code

The API client is located at `client/api/client.js` and handles all HTTP requests. It automatically:
- Sets Content-Type headers
- Handles JSON serialization/deserialization
- Provides error messages
- Supports query parameters

To customize, edit `client/api/client.js`.

---

**Configuration Date**: May 13, 2025  
**External API Base URL**: `http://localhost:4000`  
**Frontend Port**: `5173` (development)
