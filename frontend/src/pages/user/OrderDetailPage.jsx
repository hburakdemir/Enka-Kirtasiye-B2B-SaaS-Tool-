import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { orderApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Card, StatusBadge, Button } from "../../components/ui";
import toast from "react-hot-toast";

const statusSteps = [
  { key: "NEW", label: "Sipariş Alındı", icon: "📥" },
  { key: "APPROVED", label: "Onaylandı", icon: "✅" },
  { key: "COMPLETED", label: "Tamamlandı", icon: "🎉" },
];

const deliverySteps = [
  { key: "WAITING", label: "Beklemede", icon: "⏳" },
  { key: "SENT_TO_ARTIST", label: "3D Artiste Gönderildi", icon: "🎨" },
  { key: "ON_THE_WAY", label: "Yolda", icon: "🚚" },
  { key: "DELIVERED", label: "Teslim Edildi", icon: "📦" },
];

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    orderApi
      .getMyOrder(id)
      .then((res) => setOrder(res.data.data.order))
      .catch(() => {
        toast.error("Sipariş bulunamadı.");
        navigate("/dashboard");
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading)
    return (
      <DashboardLayout>
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );

  if (!order) return null;

  const orderStepIdx = statusSteps.findIndex((s) => s.key === order.orderStatus);
  const deliveryStepIdx = deliverySteps.findIndex((s) => s.key === order.deliveryStatus);

  return (
    <DashboardLayout>
      <div className="animate-fade-in max-w-3xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-xl hover:bg-ink-100 text-ink-500 transition-colors"
          >
            ← Geri
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold text-ink-900">
              Sipariş #{order.id.slice(-8).toUpperCase()}
            </h1>
            <p className="text-sm text-ink-500 mt-0.5">
              {new Date(order.createdAt).toLocaleDateString("tr-TR", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Status Timeline */}
        <Card className="p-6 mb-5">
          <h2 className="text-sm font-semibold text-ink-700 mb-5">Sipariş Durumu</h2>
          {order.orderStatus === "REJECTED" ? (
            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl">
              <span className="text-2xl">❌</span>
              <div>
                <p className="font-semibold text-red-700">Sipariş Reddedildi</p>
                {order.rejectionReason && (
                  <p className="text-sm text-red-600 mt-0.5">Sebep: {order.rejectionReason}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-0">
              {statusSteps.map((step, idx) => (
                <React.Fragment key={step.key}>
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-all ${
                        idx <= orderStepIdx
                          ? "bg-accent-500 border-accent-500 text-white"
                          : "bg-white border-ink-200 text-ink-300"
                      }`}
                    >
                      {step.icon}
                    </div>
                    <span className={`text-xs text-center font-medium ${idx <= orderStepIdx ? "text-accent-600" : "text-ink-400"}`}>
                      {step.label}
                    </span>
                  </div>
                  {idx < statusSteps.length - 1 && (
                    <div className={`h-0.5 flex-1 -mt-6 ${idx < orderStepIdx ? "bg-accent-400" : "bg-ink-200"}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </Card>

        {/* Delivery Status */}
        {order.orderStatus === "APPROVED" && (
          <Card className="p-6 mb-5">
            <h2 className="text-sm font-semibold text-ink-700 mb-5">Teslimat Durumu</h2>
            <div className="flex items-center gap-0">
              {deliverySteps.map((step, idx) => (
                <React.Fragment key={step.key}>
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-all ${
                        idx <= deliveryStepIdx
                          ? "bg-jade-500 border-jade-500 text-white"
                          : "bg-white border-ink-200 text-ink-300"
                      }`}
                    >
                      {step.icon}
                    </div>
                    <span className={`text-xs text-center font-medium ${idx <= deliveryStepIdx ? "text-jade-600" : "text-ink-400"}`}>
                      {step.label}
                    </span>
                  </div>
                  {idx < deliverySteps.length - 1 && (
                    <div className={`h-0.5 flex-1 -mt-6 ${idx < deliveryStepIdx ? "bg-jade-400" : "bg-ink-200"}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </Card>
        )}

        {/* Designer Status */}
        {order.orderStatus === "APPROVED" && (
          <Card className="p-5 mb-5 flex items-center gap-3">
            <span className="text-2xl">🎨</span>
            <div>
              <p className="text-sm font-medium text-ink-700">Tasarım Durumu</p>
              <StatusBadge status={order.designerStatus} />
            </div>
          </Card>
        )}

        {/* Description & Note */}
        <Card className="p-6 mb-5">
          <h2 className="text-sm font-semibold text-ink-700 mb-3">Sipariş Detayları</h2>
          <p className="text-sm text-ink-700 leading-relaxed mb-4">{order.description}</p>
          {order.note && (
            <div className="p-3 bg-ink-50 rounded-xl border border-ink-100">
              <p className="text-xs text-ink-500 font-medium mb-1">Ek Not</p>
              <p className="text-sm text-ink-700">{order.note}</p>
            </div>
          )}
        </Card>

        {/* Images */}
        {order.images?.length > 0 && (
          <Card className="p-6">
            <h2 className="text-sm font-semibold text-ink-700 mb-4">
              Yüklenen Görseller ({order.images.length})
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {order.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setLightbox(img.url)}
                  className="aspect-square rounded-xl overflow-hidden border border-ink-100 hover:border-accent-400 hover:shadow-md transition-all"
                >
                  <img
                    src={img.url}
                    alt="order"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 bg-ink-950/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <img
              src={lightbox}
              alt="full"
              className="max-w-full max-h-full rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default OrderDetailPage;
