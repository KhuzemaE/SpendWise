const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api', require('./routes/api'));
app.use('/api/users', require('./routes/user')); // ✅ Added this line

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
