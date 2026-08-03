"use client";

import { useApi } from "@/hooks/useApi";
import { DashboardStats } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import { OrderStatusBadge } from "@/components/ui/Badge";

function StatCard({ label, value, icon, color, trend }: {
  label: string; value: number; icon: string; color: string; trend?: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          {trend && <p className="text-xs text-green-600 mt-1 font-medium">{trend}</p>}
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${color} group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useApi<DashboardStats>("/api/Dashboard");

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your website activity</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Orders" value={stats?.totalOrders || 0} icon="🛒" color="bg-blue-50" trend="+12% this month" />
        <StatCard label="Pending Orders" value={stats?.pendingOrders || 0} icon="⏳" color="bg-amber-50" />
        <StatCard label="Total Bookings" value={stats?.totalBookings || 0} icon="📅" color="bg-purple-50" />
        <StatCard label="Unread Messages" value={stats?.unreadMessages || 0} icon="✉️" color="bg-rose-50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard label="Services" value={stats?.totalServices || 0} icon="🌱" color="bg-green-50" />
        <StatCard label="Projects" value={stats?.totalProjects || 0} icon="🏗️" color="bg-orange-50" />
        <StatCard label="News Articles" value={stats?.totalNews || 0} icon="📰" color="bg-cyan-50" />
      </div>

      {/* Activity feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Recent Orders</h2>
            <span className="text-xs text-gray-400">Last 5</span>
          </div>
          <div className="divide-y divide-gray-50">
            {stats?.recentOrders?.length === 0 && (
              <p className="px-6 py-8 text-sm text-gray-400 text-center">No orders yet.</p>
            )}
            {stats?.recentOrders?.map((order) => (
              <div key={order.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-sm font-bold text-blue-600">
                    #{order.id}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.productName}</p>
                  </div>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Recent Bookings</h2>
            <span className="text-xs text-gray-400">Last 5</span>
          </div>
          <div className="divide-y divide-gray-50">
            {stats?.recentBookings?.length === 0 && (
              <p className="px-6 py-8 text-sm text-gray-400 text-center">No bookings yet.</p>
            )}
            {stats?.recentBookings?.map((booking) => (
              <div key={booking.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-sm font-bold text-purple-600">
                    #{booking.id}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{booking.fullName}</p>
                    <p className="text-xs text-gray-500">{new Date(booking.visitDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <OrderStatusBadge status={booking.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Recent Messages</h2>
          <span className="text-xs text-gray-400">Last 5</span>
        </div>
        <div className="divide-y divide-gray-50">
          {stats?.recentMessages?.length === 0 && (
            <p className="px-6 py-8 text-sm text-gray-400 text-center">No messages yet.</p>
          )}
          {stats?.recentMessages?.map((msg) => (
            <div key={msg.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-sm font-bold text-green-600">
                  {msg.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900">{msg.name}</p>
                    {!msg.isRead && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                  </div>
                  <p className="text-xs text-gray-500 truncate">{msg.subject || msg.message.substring(0, 60)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
