const mysql = require('mysql2/promise');
require('dotenv').config();

// Most free managed MySQL hosts (TiDB Cloud, Aiven, etc.) require TLS.
// Local MySQL doesn't, so this only kicks in when DB_SSL=true is set —
// see the deployment guide for which hosts need it.
const useSSL = process.env.DB_SSL === 'true';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'weather_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ...(useSSL && { ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true } })
});

// Called once at startup. Logs the result but never crashes the server —
// the weather endpoints should keep working even if MySQL is unreachable,
// only history/favorites features depend on it.
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL connected:', process.env.DB_NAME || 'weather_app');
    connection.release();
  } catch (error) {
    console.error('❌ MySQL connection failed:', error.message);
    console.error('   Weather lookups will still work, but search history will not save.');
  }
};

module.exports = { pool, testConnection };
