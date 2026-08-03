"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Testimonial, TestimonialDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminTestimonialsPage() {
  const { data: items, isLoading, refetch } = useApi<Testimonial[]>("/api/Testimonials");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [deleting, setDeleting] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<TestimonialDto>({
    name: "",
    role: "",
    quote: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", role: "", quote: "" });
    setIsModalOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditing(item);
    setForm({ name: item.name, role: item.role || "", quote: item.quote });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/Testimonials/${editing.id}`, form);
      } else {
        await api.post("/api/Testimonials", form);
      }
      setIsModalOpen(false);
      refetch();
    } catch {
      alert("Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await api.delete(`/api/Testimonials/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<Testimonial>[] = [
    { key: "name", header: "Name" },
    { key: "role", header: "Role", render: (t) => t.role || "-" },
    { key: "quote", header: "Quote", render: (t) => (
      <span className="line-clamp-1 max-w-xs">&ldquo;{t.quote}&rdquo;</span>
    )},
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (t) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => openEdit(t)}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDeleting(t)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Testimonials" actionLabel="Add Testimonial" onAction={openCreate} />
      <Table columns={columns} data={items || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Testimonial" : "Add Testimonial"}
      >
        <div className="space-y-4">
          <Input
            label="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          <Textarea
            label="Quote"
            required
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} isLoading={isSaving}>
              {editing ? "Update" : "Create"}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Testimonial"
        message={`Are you sure you want to delete "${deleting?.name}"?`}
      />
    </div>
  );
}
