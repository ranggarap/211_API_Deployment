const db = require("../models");

function isNumericId(id) {
    return /^\d+$/.test(String(id));
}

async function getAllKomik(req, res) {
    try {
        const komik = await db.Komik.findAll();
        return res.status(200).json(komik);
    } catch (err) {
        console.error("Error fetching komik:", err.message);
        return res.status(500).json({ error: "Failed to fetch komik" });
    }
}

async function getKomikById(req, res) {
    const { id } = req.params;

    if (!isNumericId(id)) {
        return res.status(400).json({ error: "ID komik harus berupa angka" });
    }

    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: "Komik not found" });
        }
        return res.status(200).json(komik);
    } catch (err) {
        console.error("Error fetching komik:", err.message);
        return res.status(500).json({ error: "Failed to fetch komik" });
    }
}

async function createKomik(req, res) {
    const { title, description, author } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title wajib diisi" });
    }

    try {
        const newKomik = await db.Komik.create({ title, description, author });
        return res.status(201).json(newKomik);
    } catch (err) {
        console.error("Error creating komik:", err.message);
        return res.status(500).json({ error: "Failed to create komik" });
    }
}

async function updateKomik(req, res) {
    const { id } = req.params;
    const { title, description, author } = req.body;

    if (!isNumericId(id)) {
        return res.status(400).json({ error: "ID komik harus berupa angka" });
    }

    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: "Komik not found" });
        }

        komik.title = title ?? komik.title;
        komik.description = description ?? komik.description;
        komik.author = author ?? komik.author;

        await komik.save();
        return res.status(200).json(komik);
    } catch (err) {
        console.error("Error updating komik:", err.message);
        return res.status(500).json({ error: "Failed to update komik" });
    }
}

async function deleteKomik(req, res) {
    const { id } = req.params;

    if (!isNumericId(id)) {
        return res.status(400).json({ error: "ID komik harus berupa angka" });
    }

    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: "Komik not found" });
        }

        await komik.destroy();
        return res.status(200).json({ message: "Komik deleted successfully" });
    } catch (err) {
        console.error("Error deleting komik:", err.message);
        return res.status(500).json({ error: "Failed to delete komik" });
    }
}

module.exports = {
    getAllKomik,
    getKomikById,
    createKomik,
    updateKomik,
    deleteKomik,
};
