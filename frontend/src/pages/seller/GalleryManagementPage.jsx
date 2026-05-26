import React, { useEffect, useState, useRef } from "react";
import { galleryApi } from "../../api/services";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Card, Button, EmptyState } from "../../components/ui";
import toast from "react-hot-toast";

const GalleryManagementPage = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  const loadImages = () =>
    galleryApi
      .getAll()
      .then((res) => setImages(res.data.data.images))
      .catch(() => toast.error("Görseller yüklenemedi."))
      .finally(() => setLoading(false));

  useEffect(() => { loadImages(); }, []);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) { toast.error("Lütfen bir görsel seçin."); return; }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      if (title) formData.append("title", title);
      await galleryApi.create(formData);
      toast.success("Görsel eklendi.");
      setFile(null);
      setPreview(null);
      setTitle("");
      fileRef.current.value = "";
      loadImages();
    } catch (err) {
      toast.error(err.response?.data?.message || "Yükleme başarısız.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu görseli silmek istediğinizden emin misiniz?")) return;
    try {
      await galleryApi.delete(id);
      toast.success("Görsel silindi.");
      setImages((p) => p.filter((img) => img.id !== id));
    } catch {
      toast.error("Silme işlemi başarısız.");
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-ink-900">Galeri Yönetimi</h1>
          <p className="text-sm text-ink-500 mt-1">Ana sayfada gösterilecek örnek görseller</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Form */}
          <Card className="p-6 h-fit">
            <h2 className="text-sm font-semibold text-ink-800 mb-4">Yeni Görsel Ekle</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              {/* Drop Zone */}
              <div
                onClick={() => fileRef.current.click()}
                className="border-2 border-dashed border-ink-200 hover:border-accent-400 rounded-xl p-6 text-center cursor-pointer transition-colors"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                ) : (
                  <div>
                    <div className="text-3xl mb-2">🖼️</div>
                    <p className="text-sm text-ink-500">Görsel seçmek için tıklayın</p>
                  </div>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-700">Başlık (opsiyonel)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örnek tasarım başlığı"
                  className="w-full px-4 py-2.5 rounded-xl text-sm border border-ink-200 focus:outline-none focus:ring-2 focus:ring-accent-400"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" isLoading={uploading}>
                Görseli Yükle
              </Button>
            </form>
          </Card>

          {/* Gallery Grid */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-8 h-8 border-2 border-accent-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : images.length === 0 ? (
              <EmptyState
                icon="🖼️"
                title="Galeri boş"
                description="Henüz hiç örnek görsel eklenmemiş."
              />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {images.map((img) => (
                  <div key={img.id} className="relative group">
                    <div className="aspect-square rounded-2xl overflow-hidden border border-ink-100">
                      <img
                        src={img.url}
                        alt={img.title || "gallery"}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    {img.title && (
                      <p className="text-xs text-ink-600 font-medium mt-1.5 px-1 truncate">{img.title}</p>
                    )}
                    <button
                      onClick={() => handleDelete(img.id)}
                      className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default GalleryManagementPage;
