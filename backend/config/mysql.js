const mysql = require('mysql2/promise');

const mysqlConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'foodfast_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(mysqlConfig);

const connectMySQL = async () => {
  try {
    const connection = await pool.getConnection();
    console.log(`✅ MySQL Connected to database '${mysqlConfig.database}' on ${mysqlConfig.host}`);
    connection.release();
    return true;
  } catch (error) {
    console.log(`⚠️ MySQL Info: Could not connect to MySQL server (${error.message})`);
    return false;
  }
};

module.exports = { pool, connectMySQL };
