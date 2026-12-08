require('dotenv').config();

const express = require('express');
const connectDatabase = require('./db');

const app = express();
const port = process.env.PORT || 3000;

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
        console.error('Database initialization failed:', error.message);

        databasePromise = null;

        return res.status(500).json({ error: 'Database initialization failed' });
    }
});

app.get("/", (req, res) => {
    res.json({
        status: "ok",
        message: "211 API is running",
        endpoints: {
            register: "POST /api/register",
            login: "POST /api/login",
            getAllKomik: "GET /api/komik",
            getKomikById: "GET /api/komik/:id",
            createKomik: "POST /api/komik (butuh token)",
            updateKomik: "PUT /api/komik/:id (butuh token)",
            deleteKomik: "DELETE /api/komik/:id (butuh token)"
        }
    });
});

app.use("/api", require("./routes/api"));

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

if (require.main === module) {
    databasePromise = connectDatabase();
    databasePromise
        .then(() => {
            databaseReady = true;
            app.listen(port, () => {
                console.log(`Server is running on http://localhost:${port}`);
            });
        })
        .catch((error) => {
            console.error('Database initialization failed:', error.message);
            process.exitCode = 1;
        });
}

module.exports = app;