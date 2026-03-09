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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Edit3, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { TeamMember } from "../../backend.d";
import {
  useAddOrUpdateTeamMember,
  useAllTeamMembers,
  useDeleteTeamMember,
} from "../../hooks/useQueries";

interface MemberForm {
  id: bigint;
  name: string;
  role: string;
  bio: string;
  order: bigint;
}

const emptyForm = (): MemberForm => ({
  id: BigInt(0),
  name: "",
  role: "",
  bio: "",
  order: BigInt(99),
});

export default function AdminTeamTab() {
  const { data: members, isLoading } = useAllTeamMembers();
  const addOrUpdate = useAddOrUpdateTeamMember();
  const deleteMember = useDeleteTeamMember();

  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<MemberForm>(emptyForm());
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<MemberForm>(emptyForm());

  const sortedMembers = [...(members ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  const handleAdd = async () => {
    if (!addForm.name.trim() || !addForm.role.trim()) {
      toast.error("Name and role are required.");
      return;
    }
    const newOrder = BigInt(
      Math.max(...(members?.map((m) => Number(m.order)) ?? [0])) + 1,
    );
    try {
      await addOrUpdate.mutateAsync({ ...addForm, order: newOrder });
      toast.success("Team member added.");
      setAddForm(emptyForm());
      setShowAddForm(false);
    } catch {
      toast.error("Failed to add member.");
    }
  };

  const handleEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setEditForm({ ...member });
  };

  const handleSaveEdit = async () => {
    if (!editForm.name.trim() || !editForm.role.trim()) {
      toast.error("Name and role are required.");
      return;
    }
    try {
      await addOrUpdate.mutateAsync(editForm);
      toast.success("Team member updated.");
      setEditingId(null);
    } catch {
      toast.error("Failed to update member.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMember.mutateAsync(id);
      toast.success("Team member removed.");
    } catch {
      toast.error("Failed to delete member.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">
            Team Members
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            Manage your team. Order 1 = owner (highlighted on site).
          </p>
        </div>
        <Button
          data-ocid="admin.team.add_button"
          onClick={() => {
            setShowAddForm(true);
            setAddForm(emptyForm());
          }}
          className="font-heading font-semibold gap-1.5"
          size="sm"
        >
          <Plus size={14} />
          Add Member
        </Button>
      </div>

      {/* Add form */}
      {showAddForm && (
        <div className="rounded-sm border border-border bg-card p-5 space-y-4">
          <h3 className="font-heading font-semibold text-sm">
            New Team Member
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="font-heading text-xs">Name *</Label>
              <Input
                value={addForm.name}
                onChange={(e) =>
                  setAddForm((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="Full name"
                className="font-sans text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-heading text-xs">Role *</Label>
              <Input
                value={addForm.role}
                onChange={(e) =>
                  setAddForm((p) => ({ ...p, role: e.target.value }))
                }
                placeholder="e.g. Senior Consultant"
                className="font-sans text-sm"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="font-heading text-xs">Bio</Label>
            <Textarea
              value={addForm.bio}
              onChange={(e) =>
                setAddForm((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Short bio..."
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

      {/* Members list */}
      {isLoading ? (
        <div className="space-y-3">
          {["tm1", "tm2", "tm3"].map((k) => (
            <Skeleton key={k} className="h-20 w-full" />
          ))}
        </div>
      ) : sortedMembers.length === 0 ? (
        <div
          data-ocid="team.empty_state"
          className="rounded-sm border border-border p-10 text-center"
        >
          <p className="font-sans text-sm text-muted-foreground">
            No team members yet. Add your first member above.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedMembers.map((member, idx) => (
            <div
              key={String(member.id)}
              className={`rounded-sm border p-4 ${
                Number(member.order) === 1
                  ? "border-primary/30 bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {editingId === member.id ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="font-heading text-xs">Name *</Label>
                      <Input
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="font-sans text-sm"
                        size={20}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="font-heading text-xs">Role *</Label>
                      <Input
                        value={editForm.role}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, role: e.target.value }))
                        }
                        className="font-sans text-sm"
                        size={20}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="font-heading text-xs">Bio</Label>
                    <Textarea
                      value={editForm.bio}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, bio: e.target.value }))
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
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-heading font-bold text-sm text-foreground">
                        {member.name}
                      </span>
                      {Number(member.order) === 1 && (
                        <Badge
                          variant="default"
                          className="text-xs font-heading py-0"
                        >
                          Owner
                        </Badge>
                      )}
                    </div>
                    <div className="font-sans text-xs text-muted-foreground mb-1">
                      {member.role}
                    </div>
                    {member.bio && (
                      <p className="font-sans text-xs text-muted-foreground/70 line-clamp-2">
                        {member.bio}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      data-ocid={`admin.team.edit_button.${idx + 1}`}
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(member)}
                      className="font-heading text-xs gap-1 h-8 px-2.5"
                    >
                      <Edit3 size={12} />
                      Edit
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          data-ocid={`admin.team.delete_button.${idx + 1}`}
                          variant="destructive"
                          size="sm"
                          className="font-heading text-xs gap-1 h-8 px-2.5"
                        >
                          <Trash2 size={12} />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle className="font-heading">
                            Remove team member?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="font-sans">
                            This will permanently remove{" "}
                            <strong>{member.name}</strong> from the website.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="font-heading">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(member.id)}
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
