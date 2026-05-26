import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Card, StatusBadge, Button, EmptyState } from "../../components/ui";
import toast from "react-hot-toast";

const UserDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi.getMyOrders()
      .then((res) => setOrders(res.data.data.orders))
      .catch(() => toast.error("Siparişler yüklenemedi."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-ink-900">Siparişlerim</h1>
            <p className="text-sm text-ink-500 mt-1">{orders.length} sipariş</p>
          </div>
          <Link to="/dashboard/new-order">
            <Button variant="primary">+ Yeni Sipariş</Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon="📦"
            title="Henüz siparişiniz yok"
            description="İlk siparişinizi vererek 3D baskı sürecini başlatın."
            action={
              <Link to="/dashboard/new-order">
                <Button variant="primary">İlk Siparişi Ver</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-ink-400">
                        #{order.id.slice(-8).toUpperCase()}
                      </span>
                      <StatusBadge status={order.orderStatus} />
                      {order.orderStatus === "APPROVED" && (
                        <StatusBadge status={order.deliveryStatus} />
                      )}
                    </div>
                    <p className="text-sm text-ink-700 line-clamp-2 mb-3">{order.description}</p>
                    <div className="flex items-center gap-4 text-xs text-ink-400">
                      <span>🖼️ {order.images?.length || 0} görsel</span>
                      <span>📅 {new Date(order.createdAt).toLocaleDateString("tr-TR")}</span>
                      {order.orderStatus === "APPROVED" && (
                        <span>🎨 Tasarım: <StatusBadge status={order.designerStatus} /></span>
                      )}
                    </div>
                  </div>
                  <Link to={`/dashboard/orders/${order.id}`}>
                    <Button variant="outline" size="sm">Detay →</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
