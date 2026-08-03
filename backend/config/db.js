const { connectMySQL } = require('./mysql');

const connectDB = async () => {
  try {
    const isConnected = await connectMySQL();
    if (isConnected) {
      global.isMockDB = false;
      console.log('Database connected: MySQL');
    } else {
      global.isMockDB = true;
      console.log('MySQL connection unavailable. Running in mock data mode.');
    }
  } catch (error) {
    global.isMockDB = true;
    console.log('Running in mock data mode.');
  }
};

module.exports = connectDB;
