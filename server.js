require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const cors = require('cors');
const messageRoutes = require('./routes/messageRoutes');


const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json()); 

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Messaging API! It is running.' });
});

app.use('/api/messages', messageRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully.');
    
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));







