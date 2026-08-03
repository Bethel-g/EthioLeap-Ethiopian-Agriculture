"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Project, ProjectDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminProjectsPage() {
  const { data: projects, isLoading, refetch } = useApi<Project[]>("/api/Projects");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectDto>({
    title: "",
    description: "",
    location: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", description: "", location: "" });
    setIsModalOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setForm({
      title: project.title,
      description: project.description,
      location: project.location || "",
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/Projects/${editing.id}`, form);
      } else {
        await api.post("/api/Projects", form);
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
      await api.delete(`/api/Projects/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<Project>[] = [
    { key: "title", header: "Title" },
    { key: "location", header: "Location", render: (p) => p.location || "-" },
    { key: "description", header: "Description", render: (p) => (
      <span className="line-clamp-1 max-w-xs">{p.description}</span>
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
      <PageHeader title="Projects" actionLabel="Add Project" onAction={openCreate} />
      <Table columns={columns} data={projects || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Project" : "Add Project"}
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
            label="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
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
        title="Delete Project"
        message={`Are you sure you want to delete "${deleting?.title}"?`}
      />
    </div>
  );
}
