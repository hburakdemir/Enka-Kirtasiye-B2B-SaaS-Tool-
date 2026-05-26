# 3D Print Studio — Full Stack SaaS Platform

Production-ready 3D printing order management platform with role-based access control.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TailwindCSS, Redux Toolkit |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | JWT + HttpOnly Cookies + Refresh Tokens |
| Authorization | RBAC (User / Seller / Designer) |
| Mail | Nodemailer + HTML Templates |
| Upload | Multer (disk storage) |
| Validation | Zod |
| Security | Helmet, CORS, Rate Limit, XSS, NoSQL Sanitize |

---

## Project Structure

```
project/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # DB schema
│   │   └── seed.js              # Seed users
│   └── src/
│       ├── config/              # Prisma client, Nodemailer
│       ├── controllers/         # auth, order, gallery
│       ├── emails/              # mailService + HTML templates
│       ├── middlewares/         # auth, rbac, upload
│       ├── routes/              # auth, orders, gallery
│       ├── services/            # Business logic
│       ├── utils/               # AppError, jwt, auditLog
│       ├── validators/          # Zod schemas
│       ├── app.js               # Express setup
│       └── server.js            # Entry point
└── frontend/
    └── src/
        ├── api/                 # Axios client + service functions
        ├── components/
        │   ├── auth/            # ProtectedRoute, RoleRoute, GuestRoute
        │   ├── layout/          # Navbar, DashboardLayout
        │   └── ui/              # Button, Input, Badge, Card, Modal...
        ├── context/             # Redux store + authSlice
        └── pages/
            ├── auth/            # Login, Register, ForgotPassword, ResetPassword
            ├── user/            # UserDashboard, NewOrderPage, OrderDetailPage
            ├── seller/          # SellerDashboard, GalleryManagementPage
            ├── designer/        # DesignerDashboard
            └── public/          # LandingPage
```

---

## Quick Start

### 1. Database (Docker)

```bash
docker-compose up -d
```

PostgreSQL will be available at `localhost:5432`
pgAdmin at `http://localhost:5050` (admin@admin.com / admin)

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your values

npm install
npx prisma migrate dev --name init
npx prisma generate
npm run prisma:seed   # Creates test users
npm run dev
```

Backend runs at: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Environment Variables (backend/.env)

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

DATABASE_URL="postgresql://print3d:print3dpass@localhost:5432/print3d_db"

JWT_ACCESS_SECRET=your_super_secret_access_key_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key_min_32_chars

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
MAIL_FROM="3D Print Studio <noreply@3dprintstudio.com>"
```

---

## Test Credentials (after seed)

| Role | Email | Password |
|---|---|---|
| Seller | seller@3dprintstudio.com | Seller123 |
| Designer | designer@3dprintstudio.com | Designer123 |
| User | user@test.com | User1234 |

---

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Kullanıcı kaydı |
| POST | /api/auth/login | Public | Giriş yap |
| POST | /api/auth/logout | Auth | Çıkış yap |
| POST | /api/auth/refresh | Public | Token yenile |
| GET | /api/auth/me | Auth | Profil bilgisi |
| POST | /api/auth/forgot-password | Public | Şifre sıfırlama isteği |
| POST | /api/auth/reset-password | Public | Şifre sıfırla |

### Orders
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/orders | USER | Sipariş oluştur |
| GET | /api/orders/my | USER | Kendi siparişleri |
| GET | /api/orders/my/:id | USER | Sipariş detayı |
| GET | /api/orders/all | SELLER | Tüm siparişler |
| GET | /api/orders/stats | SELLER | İstatistikler |
| PATCH | /api/orders/:id/status | SELLER | Sipariş durumu |
| PATCH | /api/orders/:id/delivery-status | SELLER | Teslimat durumu |
| DELETE | /api/orders/:id | SELLER | Soft delete |
| GET | /api/orders/designer | DESIGNER | Designer siparişleri |
| PATCH | /api/orders/:id/designer-status | DESIGNER | Tasarım durumu |

### Gallery
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/gallery | Public | Tüm görseller |
| POST | /api/gallery | SELLER | Görsel ekle |
| DELETE | /api/gallery/:id | SELLER | Görsel sil |

---

## Business Flow

```
USER → Sipariş Oluştur (POST /orders)
         ↓
SELLER → Görür (GET /orders/all)
SELLER → Onaylar (PATCH /orders/:id/status { orderStatus: "APPROVED" })
         ↓
DESIGNER → Görür (GET /orders/designer — only APPROVED)
DESIGNER → Başlatır (PATCH /orders/:id/designer-status { designerStatus: "IN_PROGRESS" })
DESIGNER → Tamamlar (PATCH /orders/:id/designer-status { designerStatus: "COMPLETED" })
         ↓
SELLER → Teslimat günceller (PATCH /orders/:id/delivery-status)
         WAITING → SENT_TO_ARTIST → ON_THE_WAY → DELIVERED
         ↓
USER → Her adımda email bildirimi alır
```

---

## Status Enums

### orderStatus
`NEW` → `APPROVED` | `REJECTED` → `COMPLETED`

### designerStatus (only when orderStatus = APPROVED)
`PENDING` → `IN_PROGRESS` → `COMPLETED`

### deliveryStatus (only when orderStatus = APPROVED)
`WAITING` → `SENT_TO_ARTIST` → `ON_THE_WAY` → `DELIVERED`

---

## Security Features

- ✅ JWT Access Token (15min) + Refresh Token (7d) via HttpOnly Cookies
- ✅ bcrypt password hashing (12 rounds)
- ✅ Helmet HTTP headers
- ✅ CORS restricted to CLIENT_URL
- ✅ Rate limiting (200 req/15min global, 10/15min for auth)
- ✅ NoSQL injection sanitization
- ✅ Zod input validation
- ✅ RBAC middleware on all protected routes
- ✅ Soft delete (deletedAt field)
- ✅ Audit logging (all CUD operations)
- ✅ Password reset token expiry (1 hour)
- ✅ Token invalidation on password reset
