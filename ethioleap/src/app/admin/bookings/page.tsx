"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { VisitBooking } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import Table, { Column } from "@/components/ui/Table";
import { PageLoader } from "@/components/ui/Spinner";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import SearchFilter from "@/components/admin/SearchFilter";
import { OrderStatusBadge } from "@/components/ui/Badge";

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "Pending", label: "Pending" },
  { value: "Confirmed", label: "Confirmed" },
  { value: "Completed", label: "Completed" },
  { value: "Cancelled", label: "Cancelled" },
];

const updateStatusOptions = [
  { value: "Pending", label: "Pending" },
  { value: "Confirmed", label: "Confirmed" },
  { value: "Completed", label: "Completed" },
  { value: "Cancelled", label: "Cancelled" },
];

export default function AdminBookingsPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const url = statusFilter
    ? `/api/Bookings?status=${statusFilter}`
    : "/api/Bookings";
  const { data: bookings, isLoading, refetch } = useApi<VisitBooking[]>(url);
  const [search, setSearch] = useState("");
  const [updatingBooking, setUpdatingBooking] = useState<VisitBooking | null>(
    null
  );
  const [newStatus, setNewStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const filtered =
    bookings?.filter(
      (b) =>
        b.fullName.toLowerCase().includes(search.toLowerCase()) ||
        b.email.toLowerCase().includes(search.toLowerCase())
    ) || [];

  const handleStatusUpdate = async () => {
    if (!updatingBooking || !newStatus) return;
    setIsSaving(true);
    try {
      await api.put(`/api/Bookings/${updatingBooking.id}/status`, {
        status: newStatus,
      });
      setUpdatingBooking(null);
      refetch();
    } catch {
      alert("Failed to update status");
    } finally {
      setIsSaving(false);
    }
  };

  const columns: Column<VisitBooking>[] = [
    { key: "id", header: "#", render: (b) => b.id },
    { key: "fullName", header: "Name" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    { key: "visitDate", header: "Visit Date", render: (b) =>
      new Date(b.visitDate).toLocaleDateString()
    },
    { key: "numberOfVisitors", header: "Visitors" },
    { key: "status", header: "Status", render: (b) => (
      <OrderStatusBadge status={b.status} />
    )},
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (b) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setUpdatingBooking(b);
              setNewStatus(b.status);
            }}
          >
            Status
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader title="Visit Bookings" />
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        filter={statusFilter}
        filterOptions={statusOptions}
        onFilterChange={setStatusFilter}
      />
      <Table
        columns={columns}
        data={filtered}
        emptyMessage="No bookings found."
      />

      <Modal
        isOpen={!!updatingBooking}
        onClose={() => setUpdatingBooking(null)}
        title="Update Booking Status"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Booking #{updatingBooking?.id} — {updatingBooking?.fullName}
          </p>
          <Select
            label="Status"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            options={updateStatusOptions}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setUpdatingBooking(null)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button onClick={handleStatusUpdate} isLoading={isSaving}>
              Update
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
