# Mini Lead CRM

A production-ready Lead Management CRM built with modern React, TypeScript, and Express.

## Features

### Core Features
- **Lead Management**: View, create, edit, and delete leads
- **Search & Filter**: Full-text search by name/email and filter by status
- **Status Tracking**: Manage leads through a structured pipeline (NEW → CONTACTED → QUALIFIED → CONVERTED/LOST)
- **Real-time Updates**: Optimistic UI updates with proper error handling
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

### Bonus Features
- **Kanban Board**: Visual drag-and-drop pipeline view
- **Deep Linking**: Bookmarkable routes that persist across refreshes
- **Form Validation**: Client-side validation with Zod schema
- **Toast Notifications**: User feedback via Sonner
- **Type Safety**: Full TypeScript coverage across client and server

## Tech Stack

### Frontend
- **React 18** - UI library
- **React Router 6** - Client-side routing (SPA mode)
- **React Hook Form** - Efficient form state management
- **Zod** - Schema validation
- **TanStack Query (React Query)** - Server state management
- **Zustand** - Lightweight UI state (selections, dialogs)
- **Tailwind CSS 3** - Styling
- **Radix UI** - Accessible component library
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

### Backend
- **Express 5** - HTTP server
- **Node.js** - Runtime
- **In-memory storage** - Demo database (replace with real DB in production)

### Tools
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Vitest** - Testing framework

## Project Structure

```
client/
  ├── pages/              # Route components
  │   ├── Index.tsx      # Landing page
  │   ├── LeadsPage.tsx  # Leads list view
  │   ├── CreateLeadPage.tsx  # Create lead form
  │   ├── LeadDetailPage.tsx  # Lead detail & edit
  │   └── BoardPage.tsx   # Kanban board view
  ├── components/         # Reusable UI components
  │   ├── Sidebar.tsx
  │   ├── LeadTable.tsx
  │   ├── LeadForm.tsx
  │   ├── StatusBadge.tsx
  │   ├── StatusTransitionMenu.tsx
  │   ├── SearchBar.tsx
  │   ├── FilterBar.tsx
  │   ├── DeleteConfirmationDialog.tsx
  │   ├── LoadingState.tsx
  │   ├── ErrorState.tsx
  │   └── EmptyState.tsx
  ├── hooks/              # Custom React hooks
  │   └── useLeads.ts    # TanStack Query hooks
  ├── api/                # API client
  │   └── client.ts      # Centralized API layer
  ├── store/              # Zustand state stores
  │   └── ui.ts          # UI state (selections, etc)
  ├── types/              # Type definitions
  │   └── index.ts
  ├── utils/              # Utilities
  │   ├── transitions.ts  # Status transition logic
  │   └── formatting.ts   # Date/text formatting
  ├── App.tsx             # Root component with routing
  └── global.css          # Tailwind setup & theme

server/
  ├── routes/
  │   └── leads.ts        # Lead API endpoints
  └── index.ts            # Express server setup

shared/
  └── types.ts            # Shared type definitions
```

## API Endpoints

### Leads
- `GET /api/leads` - List leads (supports ?search=... &status=...)
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create lead
- `PUT /api/leads/:id` - Update lead
- `PATCH /api/leads/:id` - Update lead status (with validation)
- `DELETE /api/leads/:id` - Delete lead

## Status Transition Rules

The app enforces strict status transitions:

```
NEW
├─ CONTACTED
│  ├─ QUALIFIED
│  │  ├─ CONVERTED ✓ (terminal)
│  │  └─ LOST ✓ (terminal)
│  └─ LOST ✓ (terminal)
└─ LOST ✓ (terminal)
```

### Implementation Details
- **Centralized Validation**: `utils/transitions.ts` enforces valid state machines
- **Backend Validation**: Server validates transitions and rejects invalid ones
- **UI Constraints**: Invalid transitions never appear in dropdown/menu options
- **Terminal States**: CONVERTED and LOST show locked state visually
- **Error Handling**: Failed transitions show clear error messages

## State Management Architecture

### Server State (TanStack Query)
- Lead data fetched from API
- Automatic cache invalidation on mutations
- Handles loading/error/success states
- 30-second stale time for performance

### UI State (Zustand)
- Selected row checkboxes
- Dialog open/close state
- Filter sidebar state
- Lightweight, no boilerplate

### Form State (React Hook Form)
- Component-local form handling
- Real-time validation with Zod
- Efficient re-renders

## Key Design Decisions

### 1. Transition Validation
**Decision**: Centralized utility with backend enforcement
- **Why**: Prevents invalid states and reduces bugs
- **Trade-off**: Extra API call for updates, but guarantees data integrity

### 2. Optimistic Updates
**Decision**: Update UI immediately, rollback on error
- **Why**: Better perceived performance
- **Alternative**: Wait for server response (slower, but simpler)

### 3. Drag-and-Drop (Native)
**Decision**: Built-in HTML5 drag API instead of @dnd-kit
- **Why**: Simpler implementation, fewer dependencies
- **Limitation**: Less smooth animations (acceptable for MVP)
- **Upgrade Path**: Easy to swap with @dnd-kit later

### 4. In-Memory Storage (Demo)
**Decision**: Use Map instead of database
- **Why**: Works without external dependencies
- **For Production**: Replace with PostgreSQL, MongoDB, or Firebase

### 5. Zustand for UI State
**Decision**: Zustand over Context API
- **Why**: Less boilerplate, better dev experience, no prop drilling
- **When to Upgrade**: If needs get complex (Redux Toolkit as escape hatch)

## Development

### Setup
```bash
pnpm install
pnpm dev        # Start dev server on http://localhost:5173
pnpm typecheck  # Validate TypeScript
pnpm build      # Production build
pnpm test       # Run tests
```

### Environment Variables
None required for development. Backend runs on same port as frontend.

### Hot Module Replacement (HMR)
- Frontend changes reload instantly
- Server changes trigger restart
- Both client and server maintain state (where possible)

## Performance Optimizations

### For 5000+ Leads
1. **Pagination**: Currently loads all leads; add pagination endpoint
2. **Virtual Scrolling**: Use `@tanstack/react-virtual` for table/board
3. **Debounced Search**: 300ms debounce on search input
4. **Memoized Filtering**: `useMemo` prevents unnecessary recalculations
5. **Query Caching**: 30-second stale time reduces API calls
6. **Lazy Routes**: Code-split pages with React.lazy (future improvement)

### Database Optimization (Future)
- Index on `status`, `created_at`, `email`
- Full-text search on `name` and `email`
- Pagination with cursor-based approach

## Accessibility

- Semantic HTML (tables, buttons, dialogs)
- Keyboard navigation (Tab, Arrow, Enter)
- ARIA labels on interactive elements
- Focus management in dialogs
- Color contrast meets WCAG AA standards

## Production Deployment

### Netlify
```bash
pnpm build
# Deploy dist/ folder
```

### Vercel
```bash
vercel deploy
```

### Docker
```bash
docker build -t mini-crm .
docker run -p 3000:3000 mini-crm
```

### Environment Variables for Production
- `DATABASE_URL` - PostgreSQL connection string
- `API_KEY` - Any external API credentials

## Future Improvements

### High Priority
1. Real database (PostgreSQL recommended)
2. User authentication & multi-tenancy
3. Bulk actions (delete, change status)
4. Advanced filtering (date ranges, custom fields)
5. Lead history/activity timeline

### Medium Priority
1. Email integration (send/receive)
2. Activity logging & audit trail
3. Custom fields per organization
4. Lead source analytics
5. Export to CSV/PDF

### Lower Priority
1. Mobile app (React Native)
2. Real-time collaboration (WebSockets)
3. AI-powered lead scoring
4. Integrations (Salesforce, HubSpot)
5. Webhook support

## Testing

### Manual Testing
1. Create a lead (NEW)
2. View lead details
3. Change status to CONTACTED
4. Try invalid transition (should fail)
5. Edit lead information
6. Delete lead (with confirmation)
7. Search by name/email
8. Filter by status
9. Drag lead on board to new column

### Unit Tests (Future)
```bash
pnpm test
```

Add tests for:
- Transition validation logic
- Form validation (Zod schemas)
- API client error handling
- Component rendering

## Troubleshooting

### Leads not showing
- Check browser console for API errors
- Verify `/api/leads` endpoint is responding
- Clear browser cache and reload

### Status changes not working
- Verify valid transition (check transition rules)
- Check network tab for API response
- Look for error toast notifications

### Form validation issues
- Check Zod schema in form component
- Verify email format
- Clear form and try again

## Contributing

This is a demo/starter project. For production:
1. Add comprehensive tests
2. Set up CI/CD pipeline
3. Add logging and monitoring
4. Implement rate limiting
5. Add API authentication
6. Set up error tracking (Sentry, etc)

## License

MIT - Free to use and modify.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
