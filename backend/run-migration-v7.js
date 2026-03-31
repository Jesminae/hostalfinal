require('dotenv').config();
const db = require('./db');

async function migrate() {
    try {
        console.log('Running V7 Migration (Add Closing_Balances and Cook_Charges tables)...');

        // Create Closing_Balances table
        await db.query(`
            CREATE TABLE IF NOT EXISTS Closing_Balances (
                id INT AUTO_INCREMENT PRIMARY KEY,
                month VARCHAR(20) NOT NULL,
                hostel_group VARCHAR(50) NOT NULL,
                amount DECIMAL(10,2) NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY unique_month_group (month, hostel_group)
            )
        `);
        console.log('Created Closing_Balances table');

        // Create Cook_Charges table
        await db.query(`
            CREATE TABLE IF NOT EXISTS Cook_Charges (
                id INT AUTO_INCREMENT PRIMARY KEY,
                month VARCHAR(20) NOT NULL,
                amount DECIMAL(10,2) NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY unique_month (month)
            )
        `);
        console.log('Created Cook_Charges table');

        console.log('V7 Migration Success!');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        process.exit();
    }
}

migrate();
