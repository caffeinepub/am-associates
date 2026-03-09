import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2 } from "lucide-react";
import { useAllLeads } from "../../hooks/useQueries";

function formatTimestamp(ts: bigint): string {
  try {
    const ms = Number(ts / BigInt(1_000_000));
    return new Date(ms).toLocaleString();
  } catch {
    return "—";
  }
}

export default function AdminLeadsTab() {
  const { data: leads, isLoading } = useAllLeads();

  const sortedLeads = [...(leads ?? [])].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp),
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">
            Leads
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            Inquiries submitted through the website contact form.
          </p>
        </div>
        {leads && (
          <Badge variant="secondary" className="font-heading font-semibold">
            {leads.length} total
          </Badge>
        )}
      </div>

      <div className="rounded-sm border border-border overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {["l1", "l2", "l3", "l4"].map((k) => (
              <Skeleton key={k} className="h-12 w-full" />
            ))}
          </div>
        ) : sortedLeads.length === 0 ? (
          <div data-ocid="leads.empty_state" className="py-16 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground mx-auto mb-3" />
            <p className="font-sans text-sm text-muted-foreground">
              No leads yet. They'll appear here when visitors submit the contact
              form.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table data-ocid="admin.leads_table">
              <TableHeader>
                <TableRow>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    #
                  </TableHead>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    Name
                  </TableHead>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    Phone
                  </TableHead>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    Location
                  </TableHead>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    Message
                  </TableHead>
                  <TableHead className="font-heading font-semibold text-xs uppercase tracking-wide">
                    Date
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedLeads.map((lead, idx) => (
                  <TableRow key={String(lead.id)}>
                    <TableCell className="font-sans text-xs text-muted-foreground">
                      {sortedLeads.length - idx}
                    </TableCell>
                    <TableCell className="font-sans font-medium text-sm">
                      {lead.visitorName}
                    </TableCell>
                    <TableCell className="font-sans text-sm">
                      <a
                        href={`tel:${lead.phone}`}
                        className="text-primary hover:underline"
                      >
                        {lead.phone}
                      </a>
                    </TableCell>
                    <TableCell className="font-sans text-sm text-muted-foreground">
                      {lead.location}
                    </TableCell>
                    <TableCell className="font-sans text-sm text-muted-foreground max-w-xs">
                      <span className="truncate block max-w-[200px]">
                        {lead.message ?? (
                          <span className="italic text-muted-foreground/60">
                            —
                          </span>
                        )}
                      </span>
                    </TableCell>
                    <TableCell className="font-sans text-xs text-muted-foreground whitespace-nowrap">
                      {formatTimestamp(lead.timestamp)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
