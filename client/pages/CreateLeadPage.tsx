import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Sidebar } from "@/components/Sidebar";
import { LeadForm } from "@/components/LeadForm";
import { useCreateLead } from "@/hooks/useLeads";
import { CreateLeadInput } from "@/types";
import { Card } from "@/components/ui/card";

export default function CreateLeadPage() {
  const navigate = useNavigate();
  const { mutateAsync: createLead, isPending } = useCreateLead();

  const handleSubmit = async (data: CreateLeadInput) => {
    try {
      await createLead({
        ...data,
        status: "NEW",
      });
      toast.success("Lead created successfully");
      navigate("/leads");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create lead"
      );
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">New Lead</h1>
            <p className="text-slate-600">Create a new lead in your pipeline</p>
          </div>

          <Card className="p-6">
            <LeadForm
              onSubmit={handleSubmit}
              isLoading={isPending}
              onCancel={() => navigate("/leads")}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
