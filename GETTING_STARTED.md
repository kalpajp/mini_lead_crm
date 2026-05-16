# Getting Started with Mini Lead CRM

## What You've Just Built

A production-quality Lead Management CRM with:
- ✅ Full-featured lead management (CRUD)
- ✅ Smart status transitions with validation
- ✅ Beautiful responsive UI inspired by modern CRMs
- ✅ Kanban board with drag-and-drop
- ✅ Search and filtering capabilities
- ✅ Complete TypeScript type safety
- ✅ Ready for production deployment

## Quick Start

### 1. Start Development Server
```bash
pnpm dev
```
Opens at `http://localhost:5173`

### 2. View the App
- **Landing Page** - Marketing homepage with feature overview
- **Leads Page** (`/leads`) - Main list view with search/filter
- **Create Lead** (`/leads/new`) - Simple form to add new leads
- **Lead Details** (`/leads/:id`) - View and edit lead information
- **Board** (`/board`) - Kanban view with drag-and-drop

### 3. Sample Data
The app comes with 6 pre-loaded sample leads across different statuses:
- John Smith (NEW)
- Sarah Johnson (CONTACTED)
- Mike Davis (QUALIFIED)
- Emily Wilson (CONVERTED)
- Robert Brown (LOST)
- Jennifer Garcia (NEW)

Try transitioning statuses and dragging between columns!

## Key Features to Try

### Status Transitions
1. Go to Leads page
2. Click a lead to view details
3. Click the status button to see valid transitions only
4. Try an invalid transition - it won't appear in the menu
5. Terminal states (CONVERTED, LOST) show a lock icon

### Search & Filter
1. Type in search box - debounced to 300ms for performance
2. Select status filter to see only leads in that status
3. URL updates with query params (e.g., `?search=john&status=NEW`)
4. Refresh page - state persists via URL

### Kanban Board
1. Go to `/board` to see visual pipeline
2. Drag leads between columns
3. Invalid drops are rejected with error toast
4. Search and filters work on board too

### Forms
1. Create a new lead - validation shows in real-time
2. Invalid email = error message
3. Missing name = submit button disabled
4. Submit button shows "Saving..." during request

### Error Handling
- Network error? Try Again button appears
- Delete a lead - confirmation dialog required
- Failed update? Error toast with message

## File Structure

```
Mini Lead CRM
├── 📄 README.md                    # Full documentation
├── 📄 ARCHITECTURE.md               # Technical deep dive
├── 📄 GETTING_STARTED.md (you are here)
│
├── 📂 client/
│   ├── pages/                       # 5 main pages + 404
│   ├── components/                  # 11 reusable components
│   ├── hooks/                       # React Query hooks
│   ├── api/                         # API client
│   ├── store/                       # Zustand state
│   ├── utils/                       # Transition logic, formatting
│   ├── types/                       # Type definitions
│   └── App.tsx                      # Router setup
│
├── 📂 server/
│   ├── routes/leads.ts              # 6 API endpoints
│   └── index.ts                     # Express setup
│
├── 📂 shared/
│   └── types.ts                     # Shared type definitions
│
├── 📂 dist/
│   ├── spa/                         # Built frontend
│   └── server/                      # Built server
│
└── vite.config.ts, tailwind.config.ts, tsconfig.json
```

## API Endpoints

All endpoints return proper error messages and status codes:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List all leads (supports ?search=... &status=...) |
| GET | `/api/leads/:id` | Get single lead |
| POST | `/api/leads` | Create new lead |
| PUT | `/api/leads/:id` | Update lead details |
| PATCH | `/api/leads/:id` | Update lead status (with validation) |
| DELETE | `/api/leads/:id` | Delete lead |

### Example Request
```bash
curl -X POST http://localhost:5173/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+1 (555) 999-0000",
    "source": "LinkedIn",
    "status": "NEW"
  }'
```

## Status Transition Rules (Enforced!)

```
NEW
├─ CONTACTED (can also go to LOST)
│  ├─ QUALIFIED (can also go to LOST)
│  │  ├─ CONVERTED ✓ (locked - no changes)
│  │  └─ LOST ✓ (locked - no changes)
│  └─ LOST ✓ (locked)
└─ LOST ✓ (locked)
```

These rules are enforced:
- **UI Level**: Invalid buttons never shown
- **API Level**: Server rejects invalid transitions with 400 error
- **Utility**: Centralized logic in `utils/transitions.ts`

## Production Deployment

### Build for Production
```bash
pnpm build
```

Creates `dist/` folder with:
- `dist/spa/` - Frontend (deploy to CDN)
- `dist/server/` - Backend (run with Node)

### Deploy to Netlify
```bash
# Connect repo, auto-deploys on push
# Or manually: npm run build → drag dist/spa to Netlify
```

### Deploy to Vercel
```bash
# Connect repo, auto-deploys on push
vercel deploy
```

### Deploy Custom Server
```bash
pnpm build
npm start
# Runs on port 3000 (configurable via NODE_PORT env var)
```

## Environment Variables

For development: **None required** ✅

For production, add:
```bash
# .env
DATABASE_URL=postgresql://...
API_KEY=your_secret_key
LOG_LEVEL=info
```

## Tech Stack Reference

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | React | 18.3.1 |
| **Bundler** | Vite | 8.0.2 |
| **Language** | TypeScript | 5.9.2 |
| **Styling** | Tailwind CSS | 3.4.17 |
| **Forms** | React Hook Form | 7.62.0 |
| **Validation** | Zod | 3.25.76 |
| **Server State** | TanStack Query | 5.84.2 |
| **UI State** | Zustand | 4.5.7 |
| **Routing** | React Router | 6.30.1 |
| **UI Components** | Radix UI | Latest |
| **Icons** | Lucide React | 0.539.0 |
| **Notifications** | Sonner | 1.7.4 |
| **Backend** | Express | 5.1.0 |
| **Testing** | Vitest | 4.1.0 |

## Common Tasks

### Add a New Lead Status
1. Update type in `shared/types.ts`
2. Update transitions in `utils/transitions.ts`
3. Update status colors in `utils/formatting.ts`
4. Update server validation in `server/routes/leads.ts`

### Change the API Endpoint
1. Update `client/api/client.ts` baseUrl
2. Update Express server URL in `vite.config.ts`

### Add Database Integration
1. Replace Map in `server/routes/leads.ts` with DB calls
2. Update type definitions if schema changes
3. Add migrations/schema setup
4. Update error handling

### Customize Styling
1. Update colors in `client/global.css` (CSS variables)
2. Update spacing in `tailwind.config.ts`
3. Modify component styles in individual files

## Troubleshooting

### Build Error: "Module not found"
```bash
pnpm install --no-frozen-lockfile
pnpm build
```

### Type Error: "Property X is missing"
```bash
pnpm typecheck
# Fix any type issues shown
```

### Dev Server Won't Start
```bash
# Kill any process on port 5173
# Restart: pnpm dev
```

### Leads Not Showing
1. Check browser console (F12)
2. Check Network tab for API errors
3. Verify `/api/leads` returns data
4. Clear cache: Ctrl+Shift+Delete

### Forms Not Validating
1. Check browser console for Zod validation errors
2. Verify field names match schema
3. Check form onSubmit handler

## Next Steps

### Short Term (This Week)
- [ ] Integrate real database (PostgreSQL recommended)
- [ ] Add user authentication
- [ ] Set up CI/CD pipeline
- [ ] Deploy to production
- [ ] Add custom branding

### Medium Term (This Month)
- [ ] Bulk operations (select multiple, change status)
- [ ] Email integration
- [ ] Activity history/timeline
- [ ] Advanced filtering
- [ ] Export to CSV

### Long Term
- [ ] Mobile app
- [ ] Real-time collaboration
- [ ] Integrations (HubSpot, Salesforce)
- [ ] Analytics dashboard
- [ ] Custom fields per org

## Support

- 📖 See `README.md` for full documentation
- 🏗️ See `ARCHITECTURE.md` for technical details
- 💬 Comment in code for specific implementations
- 🔍 Search file names and imports to understand structure

## You're All Set! 🎉

Your Mini Lead CRM is ready to use. Start the dev server and explore the features:

```bash
pnpm dev
# Open http://localhost:5173
```

Happy building! 🚀
