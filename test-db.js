require('dotenv').config();
const mongoose = require('mongoose');

const dbUrl = process.env.ATLASDB_URL;
console.log('Attempting to connect to:', dbUrl);

mongoose.connect(dbUrl)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB!');
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ Connection failed:', err.message);
    process.exit(1);
  });
