const db = require('../models');

// GET all genre
async function getAllGenre(req, res) {
    try {
        const genre = await db.Genre.findAll();
        res.status(200).json(genre);
    } catch (error) {
        console.error('Error fetching genre:', error.message);
        res.status(500).json({ error: 'Failed to fetch genre' });
    }
}

// GET genre by ID
async function getGenreById(req, res) {
    const { id } = req.params;
    try {
        const genre = await db.Genre.findByPk(id);
        if (!genre) {
            return res.status(404).json({ error: 'Genre not found' });
        }
        res.status(200).json(genre);
    } catch (error) {
        console.error('Error fetching genre by ID:', error.message);
        res.status(500).json({ error: 'Failed to fetch genre by ID' });
    }
}

// POST create genre
async function createGenre(req, res) {
    const { name, description } = req.body;
    try {
        const newGenre = await db.Genre.create({ name, description });
        res.status(201).json(newGenre);
    } catch (error) {
        console.error('Error creating genre:', error.message);
        res.status(500).json({ error: 'Failed to create genre' });
    }
}

// PUT update genre
async function updateGenre(req, res) {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
        const genre = await db.Genre.findByPk(id);
        if (!genre) {
            return res.status(404).json({ error: 'Genre not found' });
        }
        genre.name = name || genre.name;
        genre.description = description || genre.description;
        await genre.save();
        res.status(200).json(genre);
    } catch (error) {
        console.error('Error updating genre:', error.message);
        res.status(500).json({ error: 'Failed to update genre' });
    }
}

// DELETE genre
async function deleteGenre(req, res) {
    const { id } = req.params;
    try {
        const genre = await db.Genre.findByPk(id);
        if (!genre) {
            return res.status(404).json({ error: 'Genre not found' });
        }
        await genre.destroy();
        res.status(200).json({ message: 'Genre deleted successfully' });
    } catch (error) {
        console.error('Error deleting genre:', error.message);
        res.status(500).json({ error: 'Failed to delete genre' });
    }
}

module.exports = {
    getAllGenre,
    getGenreById,
    createGenre,
    updateGenre,
    deleteGenre,
};