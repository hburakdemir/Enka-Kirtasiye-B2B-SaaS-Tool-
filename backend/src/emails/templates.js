// ============================================================
// Email Templates — HTML Mail System
// ============================================================

const baseTemplate = (content, title = "3D Print Studio") => `
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${title}</title>
  <style>
    body{margin:0;padding:0;background:#f5f5f0;font-family:'Segoe UI',Arial,sans-serif;color:#1a1a1a}
    .wrapper{max-width:600px;margin:0 auto;padding:24px 16px}
    .card{background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,.08)}
    .header{background:#0f0f0f;padding:32px 40px;text-align:center}
    .header h1{margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.3px}
    .header span{color:#a3a3a3;font-size:13px}
    .body{padding:40px}
    .body h2{margin:0 0 8px;font-size:20px;font-weight:700;color:#0f0f0f}
    .body p{margin:0 0 16px;font-size:15px;line-height:1.7;color:#444}
    .status-badge{display:inline-block;padding:8px 20px;border-radius:100px;font-size:13px;font-weight:600;margin:16px 0}
    .badge-new{background:#e8f4fd;color:#1a6fb4}
    .badge-approved{background:#e6f7ef;color:#1a7a4a}
    .badge-rejected{background:#fde8e8;color:#b41a1a}
    .badge-completed{background:#f0e8fd;color:#6b1ab4}
    .badge-in-progress{background:#fff8e6;color:#b47a1a}
    .badge-sent{background:#e8f0fd;color:#1a3fb4}
    .badge-on-way{background:#f0fde8;color:#3ab41a}
    .badge-delivered{background:#e8fde8;color:#1ab41a}
    .btn{display:inline-block;padding:14px 32px;background:#0f0f0f;color:#ffffff!important;text-decoration:none;border-radius:10px;font-size:15px;font-weight:600;margin:8px 0}
    .divider{border:none;border-top:1px solid #f0f0f0;margin:24px 0}
    .info-row{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f5f5f5;font-size:14px}
    .info-row .label{color:#888;font-weight:500}
    .info-row .value{color:#1a1a1a;font-weight:600}
    .footer{padding:24px 40px;text-align:center;font-size:12px;color:#999}
    .footer a{color:#666;text-decoration:none}
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="card">
      <div class="header">
        <h1>3D Print Studio</h1>
        <span>Profesyonel 3D Baskı Hizmetleri</span>
      </div>
      <div class="body">${content}</div>
      <div class="footer">
        <p>Bu e-posta <a href="${process.env.CLIENT_URL}">3D Print Studio</a> tarafından gönderilmiştir.</p>
        <p>Herhangi bir sorunuz için <a href="mailto:${process.env.SMTP_USER}">iletişime geçin</a>.</p>
      </div>
    </div>
  </div>
</body>
</html>
`;

// ─── Template Builders ────────────────────────────────────────

const templates = {
  orderCreated: (user, order) =>
    baseTemplate(`
      <h2>Siparişiniz Alındı! 🎉</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Siparişiniz başarıyla oluşturuldu ve inceleme sürecine alındı. Ekibimiz en kısa sürede değerlendirecek.</p>
      <div class="info-row"><span class="label">Sipariş No</span><span class="value">#${order.id.slice(-8).toUpperCase()}</span></div>
      <div class="info-row"><span class="label">Açıklama</span><span class="value">${order.description.slice(0, 60)}${order.description.length > 60 ? "..." : ""}</span></div>
      <div class="info-row"><span class="label">Durum</span><span class="value"><span class="status-badge badge-new">Yeni Sipariş</span></span></div>
      <hr class="divider"/>
      <a href="${process.env.CLIENT_URL}/dashboard/orders/${order.id}" class="btn">Siparişimi Görüntüle</a>
    `),

  orderApproved: (user, order) =>
    baseTemplate(`
      <h2>Siparişiniz Onaylandı ✅</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Harika haber! Siparişiniz ekibimiz tarafından onaylandı ve 3D tasarım sürecine alındı.</p>
      <div class="info-row"><span class="label">Sipariş No</span><span class="value">#${order.id.slice(-8).toUpperCase()}</span></div>
      <div class="info-row"><span class="label">Durum</span><span class="value"><span class="status-badge badge-approved">Onaylandı</span></span></div>
      <hr class="divider"/>
      <p>Siparişiniz şu an 3D tasarımcımıza iletildi. Süreç hakkında sizi bilgilendirmeye devam edeceğiz.</p>
      <a href="${process.env.CLIENT_URL}/dashboard/orders/${order.id}" class="btn">Durumu Takip Et</a>
    `),

  orderRejected: (user, order) =>
    baseTemplate(`
      <h2>Sipariş Durumu Güncellendi</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Ne yazık ki siparişiniz bu sefer işleme alınamadı.</p>
      <div class="info-row"><span class="label">Sipariş No</span><span class="value">#${order.id.slice(-8).toUpperCase()}</span></div>
      <div class="info-row"><span class="label">Durum</span><span class="value"><span class="status-badge badge-rejected">Reddedildi</span></span></div>
      ${order.rejectionReason ? `<div class="info-row"><span class="label">Sebep</span><span class="value">${order.rejectionReason}</span></div>` : ""}
      <hr class="divider"/>
      <p>Yeni bir sipariş oluşturmak veya daha fazla bilgi almak için bizimle iletişime geçebilirsiniz.</p>
      <a href="${process.env.CLIENT_URL}/dashboard/orders/new" class="btn">Yeni Sipariş Ver</a>
    `),

  orderCompleted: (user, order) =>
    baseTemplate(`
      <h2>Siparişiniz Tamamlandı 🎨</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>3D tasarımınız tamamlandı! Artık teslim sürecine geçildi.</p>
      <div class="info-row"><span class="label">Sipariş No</span><span class="value">#${order.id.slice(-8).toUpperCase()}</span></div>
      <div class="info-row"><span class="label">Durum</span><span class="value"><span class="status-badge badge-completed">Tamamlandı</span></span></div>
      <a href="${process.env.CLIENT_URL}/dashboard/orders/${order.id}" class="btn">Detayları Gör</a>
    `),

  deliveryStatusChanged: (user, order) => {
    const statusMap = {
      WAITING: { label: "Beklemede", badge: "badge-new" },
      SENT_TO_ARTIST: { label: "3D Artiste Teslim Edildi", badge: "badge-sent" },
      ON_THE_WAY: { label: "Yolda", badge: "badge-on-way" },
      DELIVERED: { label: "Teslim Edildi", badge: "badge-delivered" },
    };
    const s = statusMap[order.deliveryStatus] || { label: order.deliveryStatus, badge: "badge-new" };
    return baseTemplate(`
      <h2>Teslimat Durumu Güncellendi 📦</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Siparişinizin teslimat durumu güncellendi.</p>
      <div class="info-row"><span class="label">Sipariş No</span><span class="value">#${order.id.slice(-8).toUpperCase()}</span></div>
      <div class="info-row"><span class="label">Yeni Durum</span><span class="value"><span class="status-badge ${s.badge}">${s.label}</span></span></div>
      <a href="${process.env.CLIENT_URL}/dashboard/orders/${order.id}" class="btn">Takip Et</a>
    `);
  },

  forgotPassword: (user, resetUrl) =>
    baseTemplate(`
      <h2>Şifre Sıfırlama</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Şifrenizi sıfırlamak için bir istek aldık. Aşağıdaki butona tıklayarak şifrenizi yenileyin.</p>
      <p>Bu bağlantı <strong>1 saat</strong> geçerlidir.</p>
      <a href="${resetUrl}" class="btn">Şifremi Sıfırla</a>
      <hr class="divider"/>
      <p style="font-size:13px;color:#888">Bu isteği siz yapmadıysanız bu e-postayı görmezden gelebilirsiniz. Hesabınız güvende.</p>
    `),

  passwordResetSuccess: (user) =>
    baseTemplate(`
      <h2>Şifreniz Değiştirildi ✅</h2>
      <p>Merhaba <strong>${user.firstName}</strong>,</p>
      <p>Şifreniz başarıyla güncellendi. Artık yeni şifrenizle giriş yapabilirsiniz.</p>
      <p style="font-size:13px;color:#e55">Bu değişikliği siz yapmadıysanız lütfen hemen destek ekibimizle iletişime geçin.</p>
      <a href="${process.env.CLIENT_URL}/login" class="btn">Giriş Yap</a>
    `),
};

module.exports = templates;
