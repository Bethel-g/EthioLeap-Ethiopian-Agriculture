"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { ContactMessage } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import SearchFilter from "@/components/admin/SearchFilter";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminContactsPage() {
  const [unreadFilter, setUnreadFilter] = useState("");
  const url =
    unreadFilter === "true" ? "/api/Contacts?unread=true" : "/api/Contacts";
  const { data: messages, isLoading, refetch } = useApi<ContactMessage[]>(url);
  const [search, setSearch] = useState("");
  const [viewing, setViewing] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState<ContactMessage | null>(null);

  const filtered =
    messages?.filter(
      (m) =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase()) ||
        (m.subject && m.subject.toLowerCase().includes(search.toLowerCase()))
    ) || [];

  const handleView = async (msg: ContactMessage) => {
    setViewing(msg);
    if (!msg.isRead) {
      try {
        await api.get(`/api/Contacts/${msg.id}`);
        refetch();
      } catch {
        // ignore
      }
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await api.delete(`/api/Contacts/${deleting.id}`);
      setDeleting(null);
      refetch();
    } catch {
      alert("Failed to delete");
    }
  };

  const columns: Column<ContactMessage>[] = [
    { key: "name", header: "Name", render: (m) => (
      <div className="flex items-center gap-2">
        {!m.isRead && <span className="w-2 h-2 bg-red-500 rounded-full" />}
        <span className={!m.isRead ? "font-semibold" : ""}>{m.name}</span>
      </div>
    )},
    { key: "email", header: "Email" },
    { key: "subject", header: "Subject", render: (m) => m.subject || "-" },
    { key: "createdAt", header: "Date", render: (m) =>
      new Date(m.createdAt).toLocaleDateString()
    },
    {
      key: "actions",
      header: "",
      className: "w-40",
      render: (m) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => handleView(m)}>
            View
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDeleting(m)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Contact Messages" />
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        filter={unreadFilter}
        filterOptions={[
          { value: "", label: "All Messages" },
          { value: "true", label: "Unread Only" },
        ]}
        onFilterChange={setUnreadFilter}
      />
      <Table
        columns={columns}
        data={filtered}
        emptyMessage="No messages found."
      />

      <Modal
        isOpen={!!viewing}
        onClose={() => setViewing(null)}
        title="Message Details"
      >
        {viewing && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">From:</span>
                <p className="font-medium">{viewing.name}</p>
              </div>
              <div>
                <span className="text-gray-500">Email:</span>
                <p className="font-medium">{viewing.email}</p>
              </div>
              {viewing.phone && (
                <div>
                  <span className="text-gray-500">Phone:</span>
                  <p className="font-medium">{viewing.phone}</p>
                </div>
              )}
              {viewing.subject && (
                <div>
                  <span className="text-gray-500">Subject:</span>
                  <p className="font-medium">{viewing.subject}</p>
                </div>
              )}
            </div>
            <div>
              <span className="text-gray-500 text-sm">Message:</span>
              <p className="mt-1 text-sm text-gray-700 whitespace-pre-line">
                {viewing.message}
              </p>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Message"
        message="Are you sure you want to delete this message?"
      />
    </div>
  );
}
