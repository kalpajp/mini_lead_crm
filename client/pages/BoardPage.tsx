import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { useLeads, useUpdateLeadStatus } from "@/hooks/useLeads";
import { Lead, LeadStatus } from "@/types";
import { StatusBadge } from "@/components/StatusBadge";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BOARD_COLUMNS: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "LOST"];

export default function BoardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || undefined;
  const statusFilter = searchParams.get("status") as LeadStatus | undefined;

  const { data: leads, isLoading, error, refetch } = useLeads({
    search,
    status: statusFilter,
  });

  const { mutate: updateStatus } = useUpdateLeadStatus("temp");

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }
    setSearchParams(params);
  };

  const handleStatusFilter = (status?: LeadStatus) => {
    const params = new URLSearchParams(searchParams);
    if (status) {
      params.set("status", status);
    } else {
      params.delete("status");
    }
    setSearchParams(params);
  };

  const groupedLeads = useMemo(() => {
    const groups: Record<LeadStatus, Lead[]> = {
      NEW: [],
      CONTACTED: [],
      QUALIFIED: [],
      CONVERTED: [],
      LOST: [],
    };

    if (leads) {
      leads.forEach((lead) => {
        groups[lead.status].push(lead);
      });
    }

    return groups;
  }, [leads]);

  const handleCardDrag = (e: React.DragEvent, lead: Lead, targetStatus: LeadStatus) => {
    e.preventDefault();
    if (lead.status === targetStatus) return;

    const { mutate: updateStatusForCard } = useUpdateLeadStatus(lead.id);
    
    updateStatusForCard(targetStatus, {
      onSuccess: () => {
        toast.success(`Lead moved to ${targetStatus}`);
      },
      onError: (error) => {
        toast.error(error.message || `Cannot move to ${targetStatus}`);
      },
    });
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Board</h1>
            <p className="text-slate-600">Manage leads with drag-and-drop</p>
          </div>

          <div className="mb-6 flex gap-4 items-center">
            <div className="w-64">
              <SearchBar
                onSearch={handleSearch}
                defaultValue={search || ""}
                placeholder="Search leads..."
              />
            </div>
            <FilterBar
              selectedStatus={statusFilter}
              onStatusChange={handleStatusFilter}
            />
          </div>

          {isLoading && <LoadingState rows={5} />}
          {error && (
            <ErrorState
              message="Failed to load board"
              onRetry={() => refetch()}
            />
          )}
          {!isLoading && !error && (
            <div className="grid grid-cols-5 gap-4 overflow-x-auto">
              {BOARD_COLUMNS.map((status) => (
                <div key={status} className="flex flex-col min-w-80 bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-slate-900">{status}</h2>
                    <span className="text-sm text-slate-600">
                      {groupedLeads[status].length}
                    </span>
                  </div>

                  <div
                    className="flex-1 space-y-3 min-h-96 rounded-lg bg-white p-3 border border-dashed border-slate-200"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      try {
                        const leadId = e.dataTransfer.getData("leadId");
                        const lead = leads?.find((l) => l.id.toString() === leadId);
                        if (lead && lead.status !== status) {
                          handleCardDrag(e, lead, status);
                        }
                      } catch (error) {
                        console.error("Drop error:", error);
                      }
                    }}
                  >
                    {groupedLeads[status].map((lead) => (
                      <Card
                        key={lead.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.effectAllowed = "move";
                          e.dataTransfer.setData("leadId", lead.id.toString());
                        }}
                        className="p-3 cursor-move hover:shadow-md transition-shadow"
                      >
                        <p className="font-medium text-sm text-slate-900 mb-1">
                          {lead.name}
                        </p>
                        <p className="text-xs text-slate-600 mb-2">{lead.email}</p>
                        <StatusBadge status={lead.status} />
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
