import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Sidebar } from "@/components/Sidebar";
import { LeadForm } from "@/components/LeadForm";
import { StatusTransitionMenu } from "@/components/StatusTransitionMenu";
import { StatusBadge } from "@/components/StatusBadge";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { useLead, useUpdateLead, useUpdateLeadStatus } from "@/hooks/useLeads";
import { CreateLeadInput, LeadStatus } from "@/types";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatFullDate } from "@/utils/formatting";

export default function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: lead, isLoading, error, refetch } = useLead(id);
  const { mutateAsync: updateLead, isPending: isUpdating } = useUpdateLead(
    id!
  );
  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateLeadStatus(id!);

  const handleSubmit = async (data: CreateLeadInput) => {
    try {
      await updateLead(data);
      toast.success("Lead updated successfully");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update lead"
      );
    }
  };

  const handleStatusChange = (newStatus: LeadStatus) => {
    updateStatus(newStatus, {
      onSuccess: () => {
        toast.success(`Lead status updated to ${newStatus}`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to update status");
      },
    });
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-2xl mx-auto">
          {isLoading && <LoadingState rows={3} />}
          {error && (
            <ErrorState
              message="Failed to load lead"
              onRetry={() => refetch()}
            />
          )}
          {!isLoading && !error && lead && (
            <>
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2">
                    {lead.name}
                  </h1>
                  <p className="text-slate-600">{lead.email}</p>
                </div>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="edit">Edit</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <Card className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-600">
                          Status
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <StatusBadge status={lead.status} />
                          <StatusTransitionMenu
                            status={lead.status}
                            onStatusChange={handleStatusChange}
                            disabled={isUpdatingStatus}
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600">
                          Email
                        </p>
                        <p className="mt-2 text-lg text-slate-900">
                          {lead.email}
                        </p>
                      </div>
                      {lead.phone && (
                        <div>
                          <p className="text-sm font-medium text-slate-600">
                            Phone
                          </p>
                          <p className="mt-2 text-lg text-slate-900">
                            {lead.phone}
                          </p>
                        </div>
                      )}
                      {lead.source && (
                        <div>
                          <p className="text-sm font-medium text-slate-600">
                            Source
                          </p>
                          <p className="mt-2 text-lg text-slate-900">
                            {lead.source}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-slate-600">
                          Created
                        </p>
                        <p className="mt-2 text-lg text-slate-900">
                          {formatFullDate(lead.created_at)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600">
                          Updated
                        </p>
                        <p className="mt-2 text-lg text-slate-900">
                          {formatFullDate(lead.updated_at)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="edit">
                  <Card className="p-6">
                    <LeadForm
                      initialData={lead}
                      onSubmit={handleSubmit}
                      isLoading={isUpdating}
                      onCancel={() => navigate("/leads")}
                    />
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
