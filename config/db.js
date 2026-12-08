const db = require('../models');

async function connectToDatabase() {
  try {
    await db.sequelize.authenticate();
    console.log('Connection connected successfully.');

    // `alter` hanya untuk development. Di production cukup sync tanpa alter
    // agar tidak ada ALTER TABLE yang tidak perlu setiap cold start.
    await db.sequelize.sync({
      alter: process.env.NODE_ENV !== 'production'
    });
    console.log('Database synchronized successfully.');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    // Jangan process.exit di serverless (Vercel): biarkan error dilempar
    // supaya middleware di index.js bisa mengembalikan response JSON.
    throw error;
  }
}

module.exports = connectToDatabase;
