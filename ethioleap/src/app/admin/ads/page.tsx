"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Advertisement, AdvertisementDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/ui/Badge";

const positionOptions = [
  { value: "banner", label: "Banner" },
  { value: "sidebar", label: "Sidebar" },
  { value: "footer", label: "Footer" },
];

export default function AdminAdsPage() {
  const { data: ads, isLoading, refetch } = useApi<Advertisement[]>(
    "/api/Advertisements"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Advertisement | null>(null);
  const [deleting, setDeleting] = useState<Advertisement | null>(null);
  const [form, setForm] = useState<AdvertisementDto>({
    title: "",
    description: "",
    imageUrl: "",
    linkUrl: "",
    position: "banner",
    displayOrder: 0,
    isActive: true,
    startDate: new Date().toISOString().split("T")[0],
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      imageUrl: "",
      linkUrl: "",
      position: "banner",
      displayOrder: 0,
      isActive: true,
      startDate: new Date().toISOString().split("T")[0],
    });
    setIsModalOpen(true);
  };

  const openEdit = (ad: Advertisement) => {
    setEditing(ad);
    setForm({
      title: ad.title,
      description: ad.description || "",
      imageUrl: ad.imageUrl || "",
      linkUrl: ad.linkUrl || "",
      position: ad.position,
      displayOrder: ad.displayOrder,
      isActive: ad.isActive,
      startDate: ad.startDate.split("T")[0],
      endDate: ad.endDate ? ad.endDate.split("T")[0] : undefined,
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/Advertisements/${editing.id}`, form);
      } else {
        await api.post("/api/Advertisements", form);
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
      await api.delete(`/api/Advertisements/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<Advertisement>[] = [
    { key: "title", header: "Title" },
    { key: "position", header: "Position" },
    { key: "displayOrder", header: "Order" },
    { key: "isActive", header: "Active", render: (a) => (
      <Badge variant={a.isActive ? "success" : "default"}>
        {a.isActive ? "Active" : "Inactive"}
      </Badge>
    )},
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (a) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => openEdit(a)}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDeleting(a)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Advertisements" actionLabel="Add Advertisement" onAction={openCreate} />
      <Table columns={columns} data={ads || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Advertisement" : "Add Advertisement"}
        size="lg"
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
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={2}
          />
          <Input
            label="Image URL"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="https://..."
          />
          <Input
            label="Link URL"
            value={form.linkUrl}
            onChange={(e) => setForm({ ...form, linkUrl: e.target.value })}
            placeholder="https://..."
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Position"
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              options={positionOptions}
            />
            <Input
              label="Display Order"
              type="number"
              value={form.displayOrder}
              onChange={(e) =>
                setForm({
                  ...form,
                  displayOrder: parseInt(e.target.value) || 0,
                })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
            <Input
              label="End Date"
              type="date"
              value={form.endDate || ""}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) =>
                setForm({ ...form, isActive: e.target.checked })
              }
              className="rounded border-gray-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm text-gray-700">Active</span>
          </label>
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
        title="Delete Advertisement"
        message={`Are you sure you want to delete "${deleting?.title}"?`}
      />
    </div>
  );
}
