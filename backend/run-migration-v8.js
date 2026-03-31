require('dotenv').config();
const db = require('./db');

async function migrate() {
    try {
        console.log('Running V8 Migration (Add Closing_Stock_Items table)...');

        await db.query(`
            CREATE TABLE IF NOT EXISTS Closing_Stock_Items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                month VARCHAR(20) NOT NULL,
                hostel_group VARCHAR(50) NOT NULL,
                product_name VARCHAR(255) NOT NULL,
                quantity DECIMAL(10,2) NOT NULL DEFAULT 0,
                unit VARCHAR(50) NOT NULL DEFAULT 'kg',
                rate DECIMAL(10,2) NOT NULL DEFAULT 0,
                amount DECIMAL(10,2) NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('Created Closing_Stock_Items table');

        console.log('V8 Migration Success!');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        process.exit();
    }
}

migrate();
