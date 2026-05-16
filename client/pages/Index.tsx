import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, LayoutList, Kanban, Zap } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
        <div className="text-2xl font-bold text-slate-900">MiniCRM</div>
        <Button
          onClick={() => navigate("/leads")}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Get Started <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-6xl font-bold text-slate-900 leading-tight">
            Lead Management{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A modern, production-ready CRM for managing your sales pipeline.
            Create, track, and convert leads with ease.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => navigate("/leads")}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg"
            >
              Enter App <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/board")}
              className="px-8 py-6 text-lg"
            >
              View Board
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="p-6 rounded-xl border border-slate-200 bg-white hover:shadow-lg transition-shadow">
            <LayoutList className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Smart Lists
            </h3>
            <p className="text-slate-600">
              View all leads with powerful search and filter capabilities. Track
              emails, phone numbers, and custom fields.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-white hover:shadow-lg transition-shadow">
            <Kanban className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Kanban Board
            </h3>
            <p className="text-slate-600">
              Drag and drop leads across columns. Manage your pipeline with
              visual workflow automation.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-white hover:shadow-lg transition-shadow">
            <Zap className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Fast & Reliable
            </h3>
            <p className="text-slate-600">
              Built for performance. Production-ready architecture with TypeScript
              and modern React patterns.
            </p>
          </div>
        </div>

        {/* Status Flow */}
        <div className="mt-20 p-8 rounded-xl border border-slate-200 bg-white">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Smart Status Transitions
          </h2>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {["NEW", "CONTACTED", "QUALIFIED", "CONVERTED"].map((status, idx) => (
              <div key={status} className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-lg bg-blue-100 text-blue-900 font-medium">
                  {status}
                </div>
                {idx < 3 && <ArrowRight className="w-5 h-5 text-slate-400" />}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center text-sm text-slate-600">
            Leads flow through a structured pipeline with valid transitions enforced
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Button
            onClick={() => navigate("/leads")}
            className="bg-blue-600 hover:bg-blue-700 px-12 py-6 text-lg"
          >
            Launch App <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
