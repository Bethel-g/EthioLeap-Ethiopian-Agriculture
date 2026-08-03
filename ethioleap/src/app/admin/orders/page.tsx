"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { Order } from "@/lib/types";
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
  { value: "Processing", label: "Processing" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" },
];

const updateStatusOptions = [
  { value: "Pending", label: "Pending" },
  { value: "Processing", label: "Processing" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" },
];

export default function AdminOrdersPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const url = statusFilter
    ? `/api/Orders?status=${statusFilter}`
    : "/api/Orders";
  const { data: orders, isLoading, refetch } = useApi<Order[]>(url);
  const [search, setSearch] = useState("");
  const [updatingOrder, setUpdatingOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const filtered =
    orders?.filter(
      (o) =>
        o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.email.toLowerCase().includes(search.toLowerCase()) ||
        o.productName.toLowerCase().includes(search.toLowerCase())
    ) || [];

  const handleStatusUpdate = async () => {
    if (!updatingOrder || !newStatus) return;
    setIsSaving(true);
    try {
      await api.put(`/api/Orders/${updatingOrder.id}/status`, {
        status: newStatus,
      });
      setUpdatingOrder(null);
      refetch();
    } catch {
      alert("Failed to update status");
    } finally {
      setIsSaving(false);
    }
  };

  const columns: Column<Order>[] = [
    { key: "id", header: "#", render: (o) => o.id },
    { key: "customerName", header: "Customer" },
    { key: "productName", header: "Product" },
    { key: "quantity", header: "Qty" },
    { key: "phone", header: "Phone" },
    { key: "status", header: "Status", render: (o) => (
      <OrderStatusBadge status={o.status} />
    )},
    { key: "createdAt", header: "Date", render: (o) =>
      new Date(o.createdAt).toLocaleDateString()
    },
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (o) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setUpdatingOrder(o);
              setNewStatus(o.status);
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
      <PageHeader title="Orders" />
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        filter={statusFilter}
        filterOptions={statusOptions}
        onFilterChange={setStatusFilter}
      />
      <Table columns={columns} data={filtered} emptyMessage="No orders found." />

      <Modal
        isOpen={!!updatingOrder}
        onClose={() => setUpdatingOrder(null)}
        title="Update Order Status"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Order #{updatingOrder?.id} — {updatingOrder?.customerName}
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
              onClick={() => setUpdatingOrder(null)}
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
