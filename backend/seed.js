const dotenv = require('dotenv');
const { pool, connectMySQL } = require('./config/mysql');

dotenv.config();

const seedData = async () => {
  console.log('===========================================================');
  console.log('⚡ FoodFast Online Food Ordering System - MySQL Seed Tool');
  console.log('===========================================================');

  try {
    const isConnected = await connectMySQL();
    if (!isConnected) {
      console.log('\n-------------------------------------------------------------');
      console.log('⚠️  MySQL Database Notice:');
      console.log('    Could not connect to MySQL server.');
      console.log('');
      console.log('💡 How to setup MySQL database:');
      console.log('   1. Start your MySQL Server (via XAMPP, WAMP, MySQL Workbench, or service).');
      console.log('   2. Run the database creation script: database.sql');
      console.log('   3. Note: The application also includes zero-config In-Memory Mock mode,');
      console.log('      so `npm run backend` will run 100% perfectly without setup!');
      console.log('-------------------------------------------------------------\n');
      process.exit(0);
    }

    console.log('✅ Connected to MySQL database!');
    console.log('💡 To reset and seed the MySQL database, execute database.sql in MySQL Workbench or phpMyAdmin.');
    process.exit(0);
  } catch (error) {
    console.log('⚠️ Seeding info:', error.message);
    process.exit(0);
  }
};

seedData();
