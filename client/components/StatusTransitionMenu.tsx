import { LeadStatus } from "@/types";
import { getValidTransitions, isTerminalStatus } from "@/utils/transitions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Lock } from "lucide-react";

interface StatusTransitionMenuProps {
  status: LeadStatus;
  onStatusChange: (newStatus: LeadStatus) => void;
  disabled?: boolean;
}

export function StatusTransitionMenu({
  status,
  onStatusChange,
  disabled = false,
}: StatusTransitionMenuProps) {
  const validTransitions = getValidTransitions(status);
  const isTerminal = isTerminalStatus(status);

  if (isTerminal) {
    return (
      <Button disabled className="gap-2">
        <Lock className="w-4 h-4" />
        {status} (Locked)
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={disabled} className="gap-2">
          {status}
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {validTransitions.length > 0 ? (
          validTransitions.map((transition) => (
            <DropdownMenuItem
              key={transition}
              onClick={() => onStatusChange(transition)}
            >
              {transition}
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem disabled>No valid transitions</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
