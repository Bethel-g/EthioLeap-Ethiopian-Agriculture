"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Partner, PartnerDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminPartnersPage() {
  const { data: partners, isLoading, refetch } = useApi<Partner[]>("/api/Partners");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Partner | null>(null);
  const [deleting, setDeleting] = useState<Partner | null>(null);
  const [form, setForm] = useState<PartnerDto>({
    name: "",
    logoUrl: "",
    websiteUrl: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", logoUrl: "", websiteUrl: "" });
    setIsModalOpen(true);
  };

  const openEdit = (partner: Partner) => {
    setEditing(partner);
    setForm({
      name: partner.name,
      logoUrl: partner.logoUrl || "",
      websiteUrl: partner.websiteUrl || "",
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/Partners/${editing.id}`, form);
      } else {
        await api.post("/api/Partners", form);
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
      await api.delete(`/api/Partners/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<Partner>[] = [
    { key: "name", header: "Name" },
    { key: "logoUrl", header: "Logo URL", render: (p) => (
      <span className="line-clamp-1 max-w-xs text-gray-500">{p.logoUrl || "-"}</span>
    )},
    { key: "websiteUrl", header: "Website", render: (p) => (
      <span className="line-clamp-1 max-w-xs text-gray-500">{p.websiteUrl || "-"}</span>
    )},
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (p) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => openEdit(p)}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDeleting(p)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Partners" actionLabel="Add Partner" onAction={openCreate} />
      <Table columns={columns} data={partners || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Partner" : "Add Partner"}
      >
        <div className="space-y-4">
          <Input
            label="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Logo URL"
            value={form.logoUrl}
            onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
            placeholder="https://..."
          />
          <Input
            label="Website URL"
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
            placeholder="https://..."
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
        title="Delete Partner"
        message={`Are you sure you want to delete "${deleting?.name}"?`}
      />
    </div>
  );
}
