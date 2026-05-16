import { Link, useLocation } from "react-router-dom";
import { LayoutList, Kanban, Plus } from "lucide-react";

export function Sidebar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <div className="w-64 bg-slate-50 border-r border-slate-200 h-screen overflow-y-auto">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900">MiniCRM</h1>
        <p className="text-sm text-slate-600">Lead Management</p>
      </div>

      <nav className="px-4 space-y-2">
        <Link
          to="/leads"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-colors ${
            isActive("/leads")
              ? "bg-blue-100 text-blue-900"
              : "text-slate-700 hover:bg-slate-200"
          }`}
        >
          <LayoutList className="w-5 h-5" />
          Leads
        </Link>

        <Link
          to="/leads/new"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-colors ${
            location.pathname === "/leads/new"
              ? "bg-blue-100 text-blue-900"
              : "text-slate-700 hover:bg-slate-200"
          }`}
        >
          <Plus className="w-5 h-5" />
          New Lead
        </Link>

        <Link
          to="/board"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-colors ${
            isActive("/board")
              ? "bg-blue-100 text-blue-900"
              : "text-slate-700 hover:bg-slate-200"
          }`}
        >
          <Kanban className="w-5 h-5" />
          Board
        </Link>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-slate-50">
        <div className="text-xs text-slate-600">
          <p className="font-medium text-slate-700 mb-1">Mini Lead CRM</p>
          <p>Production-ready app</p>
        </div>
      </div>
    </div>
  );
}
