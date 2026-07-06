import express from "express";
import pg from "pg";

const app = express();
app.use(express.json());

const pool = process.env.DATABASE_URL
    ? new pg.Pool({ connectionString: process.env.DATABASE_URL })
    : null;

async function ensureTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS notes (
            id SERIAL PRIMARY KEY,
            text TEXT NOT NULL,
            created_at TIMESTAMPTZ DEFAULT now()
        )
    `);
}

app.get("/", (req, res) => {
    res.json({ status: "ok", db_configured: Boolean(pool) });
});

app.post("/notes", async (req, res) => {
    if (!pool) return res.status(503).json({ error: "DATABASE_URL not set" });
    const text = req.body?.text;
    if (!text) return res.status(400).json({ error: "body must be {\"text\": \"...\"}" });
    try {
        await ensureTable();
        const result = await pool.query(
            "INSERT INTO notes (text) VALUES ($1) RETURNING *", [text]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/notes", async (req, res) => {
    if (!pool) return res.status(503).json({ error: "DATABASE_URL not set" });
    try {
        await ensureTable();
        const result = await pool.query("SELECT * FROM notes ORDER BY id");
        res.json({ count: result.rowCount, notes: result.rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`mini-notes listening on port ${port}`);
});
