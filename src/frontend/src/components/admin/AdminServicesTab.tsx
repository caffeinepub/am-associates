import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Edit3, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "../../backend.d";
import {
  useAddOrUpdateService,
  useAllServices,
  useDeleteService,
} from "../../hooks/useQueries";

interface ServiceForm {
  id: bigint;
  title: string;
  description: string;
  order: bigint;
}

const emptyForm = (): ServiceForm => ({
  id: BigInt(0),
  title: "",
  description: "",
  order: BigInt(99),
});

export default function AdminServicesTab() {
  const { data: services, isLoading } = useAllServices();
  const addOrUpdate = useAddOrUpdateService();
  const deleteService = useDeleteService();

  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<ServiceForm>(emptyForm());
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<ServiceForm>(emptyForm());

  const sortedServices = [...(services ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  const handleAdd = async () => {
    if (!addForm.title.trim()) {
      toast.error("Title is required.");
      return;
    }
    const newOrder = BigInt(
      Math.max(...(services?.map((s) => Number(s.order)) ?? [0])) + 1,
    );
    try {
      await addOrUpdate.mutateAsync({ ...addForm, order: newOrder });
      toast.success("Service added.");
      setAddForm(emptyForm());
      setShowAddForm(false);
    } catch {
      toast.error("Failed to add service.");
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setEditForm({ ...service });
  };

  const handleSaveEdit = async () => {
    if (!editForm.title.trim()) {
      toast.error("Title is required.");
      return;
    }
    try {
      await addOrUpdate.mutateAsync(editForm);
      toast.success("Service updated.");
      setEditingId(null);
    } catch {
      toast.error("Failed to update service.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteService.mutateAsync(id);
      toast.success("Service removed.");
    } catch {
      toast.error("Failed to delete service.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">
            Services
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            Manage the services displayed on your website.
          </p>
        </div>
        <Button
          data-ocid="admin.services.add_button"
          onClick={() => {
            setShowAddForm(true);
            setAddForm(emptyForm());
          }}
          className="font-heading font-semibold gap-1.5"
          size="sm"
        >
          <Plus size={14} />
          Add Service
        </Button>
      </div>

      {/* Add form */}
      {showAddForm && (
        <div className="rounded-sm border border-border bg-card p-5 space-y-4">
          <h3 className="font-heading font-semibold text-sm">New Service</h3>
          <div className="space-y-1.5">
            <Label className="font-heading text-xs">Title *</Label>
            <Input
              value={addForm.title}
              onChange={(e) =>
                setAddForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="e.g. Business Strategy Consulting"
              className="font-sans text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="font-heading text-xs">Description</Label>
            <Textarea
              value={addForm.description}
              onChange={(e) =>
                setAddForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Describe this service..."
              rows={3}
              className="font-sans text-sm resize-none"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddForm(false)}
              className="font-heading text-xs gap-1"
            >
              <X size={12} /> Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={addOrUpdate.isPending}
              className="font-heading text-xs gap-1"
            >
              {addOrUpdate.isPending ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Save size={12} />
              )}
              Save
            </Button>
          </div>
        </div>
      )}

      {/* Services list */}
      {isLoading ? (
        <div className="space-y-3">
          {["sv1", "sv2", "sv3", "sv4"].map((k) => (
            <Skeleton key={k} className="h-20 w-full" />
          ))}
        </div>
      ) : sortedServices.length === 0 ? (
        <div
          data-ocid="services.empty_state"
          className="rounded-sm border border-border p-10 text-center"
        >
          <p className="font-sans text-sm text-muted-foreground">
            No services yet. Add your first service above.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedServices.map((service, idx) => (
            <div
              key={String(service.id)}
              className="rounded-sm border border-border bg-card p-4"
            >
              {editingId === service.id ? (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label className="font-heading text-xs">Title *</Label>
                    <Input
                      value={editForm.title}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, title: e.target.value }))
                      }
                      className="font-sans text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-heading text-xs">Description</Label>
                    <Textarea
                      value={editForm.description}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      rows={2}
                      className="font-sans text-sm resize-none"
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingId(null)}
                      className="font-heading text-xs gap-1"
                    >
                      <X size={12} /> Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSaveEdit}
                      disabled={addOrUpdate.isPending}
                      className="font-heading text-xs gap-1"
                    >
                      {addOrUpdate.isPending ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Save size={12} />
                      )}
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-sm text-foreground mb-1">
                      {service.title}
                    </div>
                    {service.description && (
                      <p className="font-sans text-xs text-muted-foreground line-clamp-2">
                        {service.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      data-ocid={`admin.services.edit_button.${idx + 1}`}
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(service)}
                      className="font-heading text-xs gap-1 h-8 px-2.5"
                    >
                      <Edit3 size={12} />
                      Edit
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          data-ocid={`admin.services.delete_button.${idx + 1}`}
                          variant="destructive"
                          size="sm"
                          className="font-heading text-xs h-8 px-2.5"
                        >
                          <Trash2 size={12} />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle className="font-heading">
                            Remove service?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="font-sans">
                            This will remove <strong>{service.title}</strong>{" "}
                            from your website.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="font-heading">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(service.id)}
                            className="font-heading bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
