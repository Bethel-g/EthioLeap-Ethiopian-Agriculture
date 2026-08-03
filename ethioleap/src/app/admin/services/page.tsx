"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Service, ServiceDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminServicesPage() {
  const { data: services, isLoading, refetch } = useApi<Service[]>("/api/Services");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [deleting, setDeleting] = useState<Service | null>(null);
  const [form, setForm] = useState<ServiceDto>({
    title: "",
    description: "",
    icon: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", description: "", icon: "" });
    setIsModalOpen(true);
  };

  const openEdit = (service: Service) => {
    setEditing(service);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon || "",
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/Services/${editing.id}`, form);
      } else {
        await api.post("/api/Services", form);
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
      await api.delete(`/api/Services/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<Service>[] = [
    { key: "title", header: "Title" },
    { key: "description", header: "Description", render: (s) => (
      <span className="line-clamp-1 max-w-xs">{s.description}</span>
    )},
    { key: "icon", header: "Icon", render: (s) => s.icon || "-" },
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (s) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => openEdit(s)}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDeleting(s)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Services" actionLabel="Add Service" onAction={openCreate} />
      <Table columns={columns} data={services || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Service" : "Add Service"}
      >
        <div className="space-y-4">
          <Input
            label="Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <Textarea
            label="Description"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Input
            label="Icon"
            value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            placeholder="e.g. greenhouse, hydroponic"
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
        title="Delete Service"
        message={`Are you sure you want to delete "${deleting?.title}"?`}
      />
    </div>
  );
}
