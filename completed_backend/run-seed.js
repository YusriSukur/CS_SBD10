const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const clientConfig = process.env.DATABASE_URL 
  ? { 
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false } 
    }
  : {
      user: process.env.DB_USER || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_NAME || 'sbd_store_completed',
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT || 5432,
    };

const client = new Client(clientConfig);

async function runSeed() {
  try {
    await client.connect();
    console.log('Connected to PostgreSQL');
    
    const seedPath = path.join(__dirname, 'seed.sql');
    const seedSQL = fs.readFileSync(seedPath, 'utf8');
    
    await client.query(seedSQL);
    console.log('Seed script executed successfully');
  } catch (err) {
    console.error('Error running seed:', err);
  } finally {
    await client.end();
  }
}

runSeed();