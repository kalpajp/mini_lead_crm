import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Sidebar } from "@/components/Sidebar";
import { LeadTable } from "@/components/LeadTable";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { EmptyState } from "@/components/EmptyState";
import { DeleteConfirmationDialog } from "@/components/DeleteConfirmationDialog";
import { StatusTransitionMenu } from "@/components/StatusTransitionMenu";
import { useLeads, useDeleteLead, useUpdateLeadStatus } from "@/hooks/useLeads";
import { LeadStatus } from "@/types";
import { Button } from "@/components/ui/button";

export default function LeadsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | number | null>(null);
  const [statusChangeId, setStatusChangeId] = useState<string | number | null>(null);

  const search = searchParams.get("search") || undefined;
  const statusFilter = searchParams.get("status") as LeadStatus | undefined;

  const { data: leads, isLoading, error, refetch } = useLeads({
    search,
    status: statusFilter,
  });

  const { mutate: deleteLead, isPending: isDeleting } = useDeleteLead();
  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateLeadStatus(statusChangeId as string | number);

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

  const handleEdit = (id: string | number) => {
    navigate(`/leads/${id}/edit`);
  };

  const handleDelete = (id: string | number) => {
    setSelectedLeadId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedLeadId) {
      deleteLead(selectedLeadId, {
        onSuccess: () => {
          toast.success("Lead deleted successfully");
          setDeleteDialogOpen(false);
          setSelectedLeadId(null);
        },
        onError: (error) => {
          toast.error(error.message || "Failed to delete lead");
        },
      });
    }
  };

  const handleStatusChange = (id: string | number, newStatus: LeadStatus) => {
    setStatusChangeId(id);
    updateStatus(newStatus, {
      onSuccess: () => {
        toast.success(`Lead status updated to ${newStatus}`);
        setStatusChangeId(null);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to update status");
        setStatusChangeId(null);
      },
    });
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Leads</h1>
            <p className="text-slate-600">Manage and track your sales pipeline</p>
          </div>

          <div className="mb-6 flex gap-4 items-center justify-between">
            <div className="flex gap-4 flex-1">
              <div className="w-64">
                <SearchBar
                  onSearch={handleSearch}
                  defaultValue={search || ""}
                  placeholder="Search by name or email..."
                />
              </div>
              <FilterBar
                selectedStatus={statusFilter}
                onStatusChange={handleStatusFilter}
              />
            </div>
            <Button onClick={() => navigate("/leads/new")} className="bg-blue-600 hover:bg-blue-700">
              New Lead
            </Button>
          </div>

          {isLoading && <LoadingState rows={5} />}
          {error && (
            <ErrorState
              message="Failed to load leads"
              onRetry={() => refetch()}
            />
          )}
          {!isLoading && !error && leads && leads.length === 0 && (
            <EmptyState
              title="No leads found"
              description="Create your first lead to get started"
              actionLabel="Create Lead"
              onAction={() => navigate("/leads/new")}
            />
          )}
          {!isLoading && !error && leads && leads.length > 0 && (
            <LeadTable
              leads={leads}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        </div>
      </div>

      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}
