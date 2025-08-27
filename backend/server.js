// 1️⃣ Import core packages we need
const express = require('express');         // Express helps us build our backend server easily
const cors = require('cors');               // CORS allows the frontend (React) to connect with the backend
const mongoose = require('mongoose');       // Mongoose helps us talk to MongoDB using easy code
require('dotenv').config();                 // dotenv lets us load secret keys (like DB password) from .env file

// 2️⃣ Create an instance of the Express app
const app = express();

// 3️⃣ Define which port the server should run on
const PORT = process.env.PORT || 5000;      // Use PORT from .env, or default to 5000

// 4️⃣ Connect to MongoDB (Compass)
mongoose.connect(process.env.MONGO_URI)     // This reads the MongoDB URL from .env and connects
    .then(() => console.log('MongoDB connected successfully'))   // If connection works, show this
    .catch((err) => console.error('MongoDB connection error:', err));  // If connection fails, show error

// 5️⃣ Middlewares (they run before any route is handled)
app.use(cors());                            // Allow frontend requests from different origins (e.g., React frontend)
app.use(express.json());

const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);
// Parse incoming JSON data from frontend (e.g., form inputs)

// 6️⃣ Test route to check if API is working
app.get('/', (req, res) => {
    res.send('API is running...');
});

// 7️⃣ Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
