require("dotenv").config();
const app = require("./app");
const prisma = require("./config/prisma");
const { verifyMailConnection } = require("./config/mailer");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Test DB connection
    await prisma.$connect();
    console.log("✅ PostgreSQL connected");

    // Test mail connection
    await verifyMailConnection();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📦 Environment: ${process.env.NODE_ENV}`);
    });
  } catch (err) {
    console.error("❌ Server startup failed:", err);
    process.exit(1);
  }
};

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

process.on("unhandledRejection", (err) => {
  console.error("💥 Unhandled rejection:", err);
  process.exit(1);
});

startServer();
