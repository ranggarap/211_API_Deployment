require("dotenv").config({ quiet: true });

const express = require("express");
const connectDatabase = require("./config/db");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (!databasePromise) {
        databasePromise = connectDatabase();
      }

      await databasePromise;
      databaseReady = true;
    }

    next();
  } catch (error) {
    console.error("Database initialization failed:", error.message);

    databasePromise = null;

    return res.status(500).json({
      message: "Database initialization failed."
    });
  }
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "211 API Komik is running",
    endpoints: [
      "POST /api/register",
      "POST /api/login",
      "GET /api/komik",
      "GET /api/komik/:id",
      "POST /api/komik (butuh token)",
      "PUT /api/komik/:id (butuh token)",
      "DELETE /api/komik/:id (butuh token)"
    ]
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api", require("./routes/api"));

app.use((req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan." });
});

// Vercel meng-import app ini sebagai serverless function.
// `listen` hanya dijalankan saat dijalankan langsung (npm start / npm run dev).
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
