"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { NewsArticle, NewsArticleDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Badge from "@/components/ui/Badge";

export default function AdminNewsPage() {
  const { data: articles, isLoading, refetch } = useApi<NewsArticle[]>("/api/News");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [deleting, setDeleting] = useState<NewsArticle | null>(null);
  const [form, setForm] = useState<NewsArticleDto>({
    title: "",
    summary: "",
    content: "",
    author: "",
    isPublished: false,
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", summary: "", content: "", author: "", isPublished: false });
    setIsModalOpen(true);
  };

  const openEdit = (article: NewsArticle) => {
    setEditing(article);
    setForm({
      title: article.title,
      summary: article.summary || "",
      content: article.content,
      author: article.author || "",
      isPublished: article.isPublished,
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (editing) {
        await api.put(`/api/News/${editing.id}`, form);
      } else {
        await api.post("/api/News", form);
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
      await api.delete(`/api/News/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const togglePublish = async (article: NewsArticle) => {
    try {
      await api.put(`/api/News/${article.id}`, {
        ...article,
        summary: article.summary || "",
        author: article.author || "",
        isPublished: !article.isPublished,
      });
      refetch();
    } catch {
      alert("Failed to update");
    }
  };

  const columns: Column<NewsArticle>[] = [
    { key: "title", header: "Title" },
    { key: "author", header: "Author", render: (a) => a.author || "-" },
    { key: "status", header: "Status", render: (a) => (
      <Badge variant={a.isPublished ? "success" : "warning"}>
        {a.isPublished ? "Published" : "Draft"}
      </Badge>
    )},
    { key: "createdAt", header: "Date", render: (a) =>
      new Date(a.createdAt).toLocaleDateString()
    },
    {
      key: "actions",
      header: "",
      className: "w-40",
      render: (a) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => togglePublish(a)}>
            {a.isPublished ? "Unpublish" : "Publish"}
          </Button>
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
      <PageHeader title="News & Articles" actionLabel="Add Article" onAction={openCreate} />
      <Table columns={columns} data={articles || []} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editing ? "Edit Article" : "Add Article"}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <Input
            label="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <Textarea
            label="Summary"
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            rows={2}
          />
          <Textarea
            label="Content"
            required
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={8}
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
              className="rounded border-gray-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm text-gray-700">Published</span>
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
        title="Delete Article"
        message={`Are you sure you want to delete "${deleting?.title}"?`}
      />
    </div>
  );
}
