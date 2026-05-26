import React, { useEffect, useState, useCallback } from "react";
import { orderApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Card, StatusBadge, Button, EmptyState } from "../../components/ui";
import toast from "react-hot-toast";

const DesignerDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [updating, setUpdating] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await orderApi.getDesignerOrders(filter ? { designerStatus: filter } : {});
      setOrders(res.data.data.orders);
    } catch {
      toast.error("İşler yüklenemedi.");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { loadOrders(); }, [loadOrders]);

  const handleStatusUpdate = async (orderId, designerStatus) => {
    setUpdating(orderId);
    try {
      await orderApi.updateDesignerStatus(orderId, { designerStatus });
      toast.success("Durum güncellendi.");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Güncelleme başarısız.");
    } finally {
      setUpdating(null);
    }
  };

  const inProgress = orders.filter((o) => o.designerStatus === "IN_PROGRESS");
  const pending = orders.filter((o) => o.designerStatus === "PENDING");
  const completed = orders.filter((o) => o.designerStatus === "COMPLETED");

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-ink-900">Designer Dashboard</h1>
          <p className="text-sm text-ink-500 mt-1">Onaylanan siparişleri yönetin</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-4 text-center">
            <p className="text-2xl font-display font-bold text-amber-600">{pending.length}</p>
            <p className="text-sm text-ink-500">Bekliyor</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-display font-bold text-blue-600">{inProgress.length}</p>
            <p className="text-sm text-ink-500">İşlemde</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-display font-bold text-jade-600">{completed.length}</p>
            <p className="text-sm text-ink-500">Tamamlanan</p>
          </Card>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-3 mb-6">
          {[
            { value: "", label: "Tümü" },
            { value: "PENDING", label: "Bekliyor" },
            { value: "IN_PROGRESS", label: "İşlemde" },
            { value: "COMPLETED", label: "Tamamlanan" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === opt.value
                  ? "bg-accent-500 text-white"
                  : "bg-white border border-ink-200 text-ink-600 hover:border-ink-400"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Orders */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon="🎨"
            title="İş bulunamadı"
            description="Seçilen filtreye uygun iş bulunmuyor."
          />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-xs font-mono text-ink-400">
                          #{order.id.slice(-8).toUpperCase()}
                        </span>
                        <StatusBadge status={order.designerStatus} />
                        <StatusBadge status={order.deliveryStatus} />
                      </div>
                      <p className="text-sm text-ink-700 mb-2 line-clamp-2">{order.description}</p>
                      {order.note && (
                        <p className="text-xs text-ink-500 italic">📝 {order.note}</p>
                      )}
                      <div className="flex items-center gap-3 mt-2 text-xs text-ink-400">
                        <span>👤 {order.user?.firstName} {order.user?.lastName}</span>
                        <span>🖼️ {order.images?.length} görsel</span>
                        <span>📅 {new Date(order.createdAt).toLocaleDateString("tr-TR")}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                        className="px-3 py-1.5 rounded-lg text-xs border border-ink-200 text-ink-600 hover:border-ink-400 transition-colors"
                      >
                        {expanded === order.id ? "Gizle" : "Görseller"}
                      </button>
                      {order.designerStatus === "PENDING" && (
                        <Button
                          size="sm"
                          variant="outline"
                          isLoading={updating === order.id}
                          onClick={() => handleStatusUpdate(order.id, "IN_PROGRESS")}
                        >
                          ▶ Başlat
                        </Button>
                      )}
                      {order.designerStatus === "IN_PROGRESS" && (
                        <Button
                          size="sm"
                          variant="primary"
                          isLoading={updating === order.id}
                          onClick={() => handleStatusUpdate(order.id, "COMPLETED")}
                        >
                          ✅ Tamamlandı
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Images */}
                  {expanded === order.id && order.images?.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-ink-100">
                      <p className="text-xs font-medium text-ink-500 mb-3">Yüklenen Görseller</p>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {order.images.map((img) => (
                          <a
                            key={img.id}
                            href={img.url}
                            target="_blank"
                            rel="noreferrer"
                            className="aspect-square rounded-lg overflow-hidden border border-ink-100 hover:border-accent-400 transition-colors"
                          >
                            <img
                              src={img.url}
                              alt="order"
                              className="w-full h-full object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DesignerDashboard;
