# Mini Lead CRM - Architecture & Design

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (React/Vite)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Pages (LeadsPage, CreateLeadPage, LeadDetailPage, BoardPage)   │
│         ↓                                                         │
│  Components (Table, Form, Buttons, Dialogs, etc.)               │
│         ↓                                                         │
│  Hooks (useLeads, custom hooks)  ←→ API Client                  │
│         ↓                              ↓                         │
│  TanStack Query (Server State)    fetch("/api/...")             │
│         ↓                                                         │
│  Zustand Store (UI State)                                       │
│                                                                   │
│  [State]: Selections, Dialog open/close, Filters                │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTP
┌─────────────────────────────────────────────────────────────────┐
│                     Server (Express/Node)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  GET  /api/leads          → getLeads() → Leads[]                │
│  GET  /api/leads/:id      → getLead() → Lead                    │
│  POST /api/leads          → createLead() → Lead                 │
│  PUT  /api/leads/:id      → updateLead() → Lead                 │
│  PATCH /api/leads/:id     → updateLeadStatus() → Lead           │
│  DELETE /api/leads/:id    → deleteLead() → 204                  │
│                                                                   │
│  [Database]: In-memory Map (demo), upgrade to PostgreSQL         │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## State Management

### Server State (TanStack Query)
```
Lead Data
├── Cache: keeps data in memory
├── Stale Time: 30 seconds
├── Query Keys: ['leads', params] for variation
└── Auto Invalidation: on create/update/delete

Benefits:
• Reduces network requests
• Handles loading/error states automatically
• Optimistic updates with rollback
```

### UI State (Zustand)
```
UIStore
├── selectedRows: Set<ID>
├── toggleRowSelection(id)
├── selectAll(ids)
└── clearSelection()

Benefits:
• No prop drilling
• Minimal boilerplate
• Perfect for small state
```

### Form State (React Hook Form)
```
Form Component
├── useForm() hook
├── Zod validation
├── Error messages
└── Disabled submit when invalid

Benefits:
• Efficient form handling
• Real-time validation
• Minimal re-renders
```

## Status Transition State Machine

```typescript
type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST"

Transitions:
NEW        → CONTACTED, LOST
CONTACTED  → QUALIFIED, LOST
QUALIFIED  → CONVERTED, LOST
CONVERTED  → (terminal, no transitions)
LOST       → (terminal, no transitions)
```

### Where Validation Happens

1. **Client-Side (UI Layer)**
   - `getValidTransitions(status)` - shows only valid buttons
   - `StatusTransitionMenu` - renders dropdown with valid options only
   - User cannot see invalid transitions in UI

2. **Backend (API Layer)**
   - `validTransitions` record validates on PATCH /leads/:id
   - Returns 400 if invalid transition attempted
   - Prevents data corruption

3. **Utilities**
   - Centralized in `utils/transitions.ts`
   - DRY principle: single source of truth
   - Easy to test and modify

## Component Hierarchy

```
App (Router setup)
├── BrowserRouter
├── QueryClientProvider
├── TooltipProvider
└── Routes
    ├── / → Index (Landing)
    ├── /leads → LeadsPage
    │   ├── Sidebar
    │   ├── SearchBar
    │   ├── FilterBar
    │   ├── LeadTable
    │   │   ├── StatusBadge × N
    │   │   └── DropdownMenu × N
    │   └── DeleteConfirmationDialog
    │
    ├── /leads/new → CreateLeadPage
    │   ├── Sidebar
    │   └── LeadForm
    │       ├── Input × 4
    │       └── Button × 2
    │
    ├── /leads/:id → LeadDetailPage
    │   ├── Sidebar
    │   ├── Tabs
    │   │   ├── Overview Tab
    │   │   │   ├── StatusBadge
    │   │   │   └── StatusTransitionMenu
    │   │   └── Edit Tab
    │   │       └── LeadForm
    │
    ├── /board → BoardPage
    │   ├── Sidebar
    │   ├── SearchBar
    │   ├── FilterBar
    │   └── Board Columns × 5
    │       ├── Column header
    │       └── Card × N
    │           ├── statusBadge
    │           └── [Draggable]
    │
    └── * → NotFound
```

## Data Flow Example: Update Lead Status

```
User clicks "CONTACTED" in dropdown
         ↓
StatusTransitionMenu.onClick()
         ↓
handleStatusChange(leadId, "CONTACTED")
         ↓
useUpdateLeadStatus().mutate("CONTACTED")
         ↓
apiClient.updateLeadStatus(leadId, "CONTACTED")
         ↓
fetch("PATCH /api/leads/:id", { status: "CONTACTED" })
         ↓
[Server validates transition: NEW → CONTACTED ✓]
         ↓
Return updated Lead
         ↓
TanStack Query invalidates cache
         ↓
Component re-renders with new status
         ↓
Toast: "Lead status updated to CONTACTED"
```

## API Design Patterns

### Request/Response Format
```typescript
// Success
Response {
  200: Lead
  201: Lead (on create)
  204: empty (on delete)
}

// Error
Response {
  400: { message: "Cannot transition from NEW to CONVERTED" }
  404: { message: "Lead not found" }
  500: { message: "Failed to update lead" }
}
```

### Pagination (Future)
```typescript
// Add query params when supporting large datasets
/api/leads?page=1&limit=50&sortBy=updated_at&order=desc
Response {
  data: Lead[],
  total: number,
  page: number,
  hasMore: boolean
}
```

## Performance Optimizations

### 1. Debounced Search
```typescript
// SearchBar.tsx
useEffect(() => {
  const timer = setTimeout(() => {
    onSearch(query);
  }, 300); // Wait 300ms after user stops typing
  return () => clearTimeout(timer);
}, [query]);
```

### 2. Query Caching
```typescript
useQuery({
  queryKey: ['leads', params],
  queryFn: () => apiClient.getLeads(params),
  staleTime: 30000, // 30 seconds
})
```

### 3. Memoized Grouping (Board)
```typescript
const groupedLeads = useMemo(() => {
  // Only recalculate when leads change
  return groupLeadsByStatus(leads);
}, [leads]);
```

### 4. Conditional Rendering
```typescript
// Only render when needed
{!isLoading && !error && leads && leads.length > 0 && (
  <LeadTable leads={leads} />
)}
```

## Error Handling Strategy

### API Errors
```
Fetch error
  ↓
apiClient catches and throws
  ↓
Hook catches in onError
  ↓
toast.error(message)
  ↓
User sees: "Failed to update lead"
  ↓
Can retry or refresh
```

### Form Errors
```
User submits invalid form
  ↓
Zod validation fails
  ↓
Error message displays under field
  ↓
Submit button disabled
  ↓
User fixes and resubmits
```

### Transition Errors
```
User drags lead to invalid column
  ↓
Server rejects with 400
  ↓
toast.error("Cannot transition from X to Y")
  ↓
UI rolls back to original position
  ↓
User sees message explaining why
```

## Security Considerations

### Current Implementation
- ✅ Input validation (Zod on client)
- ✅ Server-side validation (Express middleware)
- ✅ HTTP status codes
- ✅ No hardcoded secrets

### For Production
- [ ] User authentication (JWT/Sessions)
- [ ] Authorization checks (user owns lead)
- [ ] Rate limiting (prevent abuse)
- [ ] CORS configuration (restrict origins)
- [ ] Input sanitization (prevent injection)
- [ ] HTTPS only
- [ ] Environment variables for secrets
- [ ] SQL injection prevention (use prepared statements)
- [ ] CSRF tokens for state-changing requests

## Testing Strategy

### Unit Tests
```typescript
// utils/transitions.test.ts
describe('getValidTransitions', () => {
  it('NEW can transition to CONTACTED', () => {
    expect(getValidTransitions('NEW')).toContain('CONTACTED');
  });
  
  it('CONVERTED has no transitions', () => {
    expect(getValidTransitions('CONVERTED')).toEqual([]);
  });
});
```

### Component Tests
```typescript
// components/__tests__/LeadForm.test.tsx
describe('LeadForm', () => {
  it('displays validation error for invalid email', async () => {
    render(<LeadForm onSubmit={mock} />);
    // Type invalid email
    // Assert error message
  });
});
```

### Integration Tests
```typescript
// Create → Update → Delete flow
// Search → Filter flow
// Drag and drop transition
```

## Deployment Checklist

### Frontend
- [ ] Build passes (`pnpm build`)
- [ ] No console errors
- [ ] Type checking passes (`pnpm typecheck`)
- [ ] Environment variables set
- [ ] API endpoint configured

### Backend
- [ ] Database migrations run
- [ ] Env vars: DATABASE_URL, API_KEY, etc.
- [ ] CORS configured for frontend domain
- [ ] Rate limiting enabled
- [ ] Error logging configured
- [ ] Health check endpoint (/api/health)

### DevOps
- [ ] SSL certificate (HTTPS)
- [ ] Domain configured
- [ ] CDN for static assets
- [ ] Monitoring/alerting
- [ ] Backup strategy
- [ ] Disaster recovery plan

## Migration Guide (Future)

### From In-Memory to PostgreSQL

```typescript
// Before: server/routes/leads.ts
const leads = new Map();

// After: database.ts
const db = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function getLeads() {
  const result = await db.query('SELECT * FROM leads');
  return result.rows;
}
```

### From In-Memory to MongoDB

```typescript
// After: database.ts
const client = new MongoClient(process.env.MONGODB_URL);
const db = client.db('minicrm');

export async function getLeads() {
  return await db.collection('leads').find().toArray();
}
```

## Summary

This architecture prioritizes:
1. **Simplicity** - Easy to understand and modify
2. **Type Safety** - Full TypeScript coverage
3. **Scalability** - Can handle 5000+ leads with pagination
4. **Maintainability** - Clear separation of concerns
5. **User Experience** - Optimistic updates, error handling, loading states

The foundation is solid for building a production CRM application.
