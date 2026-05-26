import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { orderApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Button, Card } from "../../components/ui";
import toast from "react-hot-toast";

const NewOrderPage = () => {
  const [description, setDescription] = useState("");
  const [note, setNote] = useState("");
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();
  const navigate = useNavigate();

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files);
    if (files.length + selected.length > 10) {
      toast.error("En fazla 10 görsel yükleyebilirsiniz.");
      return;
    }
    setFiles((p) => [...p, ...selected]);
    const newPreviews = selected.map((f) => URL.createObjectURL(f));
    setPreviews((p) => [...p, ...newPreviews]);
  };

  const removeFile = (idx) => {
    setFiles((p) => p.filter((_, i) => i !== idx));
    setPreviews((p) => {
      URL.revokeObjectURL(p[idx]);
      return p.filter((_, i) => i !== idx);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) {
      toast.error("En az bir görsel yüklemelisiniz.");
      return;
    }
    if (description.trim().length < 10) {
      toast.error("Açıklama en az 10 karakter olmalıdır.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("description", description);
      if (note) formData.append("note", note);
      files.forEach((f) => formData.append("images", f));

      await orderApi.createOrder(formData);
      toast.success("Siparişiniz oluşturuldu!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Sipariş oluşturulamadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in max-w-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-ink-900">Yeni Sipariş</h1>
          <p className="text-sm text-ink-500 mt-1">Görsellerinizi yükleyin ve sipariş detaylarını girin</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <Card className="p-6">
            <h2 className="text-sm font-semibold text-ink-800 mb-4">Görsel Yükleme <span className="text-accent-500">*</span></h2>

            {/* Drop Zone */}
            <div
              onClick={() => fileRef.current.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const dt = e.dataTransfer;
                handleFiles({ target: { files: dt.files } });
              }}
              className="border-2 border-dashed border-ink-200 hover:border-accent-400 rounded-xl p-8 text-center cursor-pointer transition-colors group"
            >
              <div className="text-3xl mb-2">🖼️</div>
              <p className="text-sm font-medium text-ink-600 group-hover:text-accent-600">
                Görsel seçmek için tıklayın veya sürükleyin
              </p>
              <p className="text-xs text-ink-400 mt-1">JPEG, PNG, WEBP — Maks 10MB, en fazla 10 dosya</p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFiles}
            />

            {/* Previews */}
            {previews.length > 0 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {previews.map((src, idx) => (
                  <div key={idx} className="relative group aspect-square">
                    <img src={src} alt={`preview-${idx}`} className="w-full h-full object-cover rounded-xl border border-ink-100" />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            {files.length > 0 && (
              <p className="text-xs text-ink-400 mt-2">{files.length} görsel seçildi</p>
            )}
          </Card>

          {/* Order Description */}
          <Card className="p-6">
            <h2 className="text-sm font-semibold text-ink-800 mb-4">Sipariş Detayları</h2>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-700">
                  Açıklama <span className="text-accent-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Baskı projenizi detaylı olarak açıklayın..."
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white border border-ink-200 hover:border-ink-300 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all resize-none"
                />
                <p className="text-xs text-ink-400">{description.length}/1000 karakter</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-700">Ek Not (opsiyonel)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Eklemek istediğiniz özel notlar..."
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white border border-ink-200 hover:border-ink-300 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>
          </Card>

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary" size="lg" isLoading={loading} className="flex-1">
              Sipariş Oluştur
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => navigate("/dashboard")}>
              İptal
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default NewOrderPage;
