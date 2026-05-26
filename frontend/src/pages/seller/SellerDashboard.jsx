import React, { useEffect, useState, useCallback } from "react";
import { orderApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  Card, StatCard, StatusBadge, Button, Modal, EmptyState,
} from "../../components/ui";
import toast from "react-hot-toast";

const ORDER_STATUS_OPTIONS = [
  { value: "", label: "Tümü" },
  { value: "NEW", label: "Yeni" },
  { value: "APPROVED", label: "Onaylanan" },
  { value: "REJECTED", label: "Reddedilen" },
  { value: "COMPLETED", label: "Tamamlanan" },
];

const DELIVERY_OPTIONS = [
  { value: "WAITING", label: "Beklemede" },
  { value: "SENT_TO_ARTIST", label: "3D Artiste Gönderildi" },
  { value: "ON_THE_WAY", label: "Yolda" },
  { value: "DELIVERED", label: "Teslim Edildi" },
];

const SellerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [statusModal, setStatusModal] = useState(null); // { order, type: 'status'|'delivery' }
  const [rejectReason, setRejectReason] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes] = await Promise.all([
        orderApi.getStats(),
        orderApi.getAllOrders(filter ? { orderStatus: filter } : {}),
      ]);
      setStats(statsRes.data.data.stats);
      setOrders(ordersRes.data.data.orders);
    } catch {
      toast.error("Veriler yüklenemedi.");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleStatusChange = async (newStatus) => {
    if (!statusModal) return;
    setUpdating(true);
    try {
      await orderApi.updateOrderStatus(statusModal.order.id, {
        orderStatus: newStatus,
        ...(newStatus === "REJECTED" && rejectReason ? { rejectionReason: rejectReason } : {}),
      });
      toast.success("Sipariş durumu güncellendi.");
      setStatusModal(null);
      setRejectReason("");
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Güncelleme başarısız.");
    } finally {
      setUpdating(false);
    }
  };

  const handleDeliveryChange = async (deliveryStatus) => {
    if (!statusModal) return;
    setUpdating(true);
    try {
      await orderApi.updateDeliveryStatus(statusModal.order.id, { deliveryStatus });
      toast.success("Teslimat durumu güncellendi.");
      setStatusModal(null);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Güncelleme başarısız.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-ink-900">Seller Dashboard</h1>
          <p className="text-sm text-ink-500 mt-1">Sipariş yönetimi ve istatistikler</p>
        </div>

        {/* Stat Cards */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <StatCard label="Toplam Sipariş" value={stats.total} icon="📋" color="blue" />
            <StatCard label="Yeni" value={stats.new} icon="🆕" color="accent" />
            <StatCard label="Onaylanan" value={stats.approved} icon="✅" color="jade" />
            <StatCard label="Reddedilen" value={stats.rejected} icon="❌" color="red" />
            <StatCard label="İşlemde" value={stats.inProgress} icon="⚙️" color="purple" />
          </div>
        )}

        {/* Filter */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          {ORDER_STATUS_OPTIONS.map((opt) => (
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

        {/* Orders Table */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState icon="📭" title="Sipariş bulunamadı" description="Seçilen filtreye uygun sipariş yok." />
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-100 bg-ink-50">
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Sipariş</th>
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Müşteri</th>
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Durum</th>
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Teslimat</th>
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Tasarım</th>
                    <th className="text-left py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">Tarih</th>
                    <th className="text-right py-3 px-5 text-xs font-semibold text-ink-500 uppercase tracking-wide">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-50">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-ink-50/50 transition-colors">
                      <td className="py-4 px-5">
                        <div>
                          <p className="font-mono text-xs text-ink-500">#{order.id.slice(-8).toUpperCase()}</p>
                          <p className="text-ink-800 mt-0.5 line-clamp-1 max-w-[180px]">{order.description}</p>
                          <p className="text-xs text-ink-400 mt-0.5">🖼️ {order.images?.length} görsel</p>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-medium text-ink-800">
                          {order.user?.firstName} {order.user?.lastName}
                        </p>
                        <p className="text-xs text-ink-400">{order.user?.email}</p>
                      </td>
                      <td className="py-4 px-5">
                        <StatusBadge status={order.orderStatus} />
                      </td>
                      <td className="py-4 px-5">
                        {order.orderStatus === "APPROVED" ? (
                          <StatusBadge status={order.deliveryStatus} />
                        ) : (
                          <span className="text-ink-300 text-xs">—</span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        {order.orderStatus === "APPROVED" ? (
                          <StatusBadge status={order.designerStatus} />
                        ) : (
                          <span className="text-ink-300 text-xs">—</span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <p className="text-xs text-ink-500">
                          {new Date(order.createdAt).toLocaleDateString("tr-TR")}
                        </p>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-end gap-2">
                          {order.orderStatus === "NEW" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setStatusModal({ order, type: "status" })}
                            >
                              Değerlendir
                            </Button>
                          )}
                          {order.orderStatus === "APPROVED" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setStatusModal({ order, type: "delivery" })}
                            >
                              Teslimat
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>

      {/* Status Modal */}
      <Modal
        isOpen={!!statusModal && statusModal.type === "status"}
        onClose={() => { setStatusModal(null); setRejectReason(""); }}
        title="Sipariş Değerlendir"
      >
        {statusModal && (
          <div className="space-y-4">
            <div className="p-4 bg-ink-50 rounded-xl">
              <p className="text-xs text-ink-500 mb-1">Sipariş #{statusModal.order.id.slice(-8).toUpperCase()}</p>
              <p className="text-sm text-ink-700">{statusModal.order.description}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-ink-700">Red sebebi (opsiyonel)</label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Reddetmek istiyorsanız sebep girebilirsiniz..."
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl text-sm border border-ink-200 focus:outline-none focus:ring-2 focus:ring-accent-400 resize-none"
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="primary"
                className="flex-1"
                isLoading={updating}
                onClick={() => handleStatusChange("APPROVED")}
              >
                ✅ Onayla
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                isLoading={updating}
                onClick={() => handleStatusChange("REJECTED")}
              >
                ❌ Reddet
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delivery Modal */}
      <Modal
        isOpen={!!statusModal && statusModal.type === "delivery"}
        onClose={() => setStatusModal(null)}
        title="Teslimat Durumunu Güncelle"
      >
        {statusModal && (
          <div className="space-y-3">
            {DELIVERY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleDeliveryChange(opt.value)}
                disabled={updating || statusModal.order.deliveryStatus === opt.value}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                  statusModal.order.deliveryStatus === opt.value
                    ? "border-accent-400 bg-accent-50 text-accent-700"
                    : "border-ink-200 hover:border-ink-400 text-ink-700"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {opt.label}
                {statusModal.order.deliveryStatus === opt.value && " ✓"}
              </button>
            ))}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default SellerDashboard;
