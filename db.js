const db = require('./models');

async function connectToDatabase() {
    await db.sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Jangan pakai alter: true di production (berisiko & lambat di cold start).
    const syncOptions = process.env.NODE_ENV === 'production' ? {} : { alter: true };
    await db.sequelize.sync(syncOptions);
    console.log('Database synchronized');
}

module.exports = connectToDatabase;