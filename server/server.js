const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config(); // Load environment variables from .env file

const app = express();

// Middleware
app.use(cors()); // allow frontend to access backend
app.use(express.json()); // parse JSON request bodies

// routes
app.get('/', (req, res) => { 
    res.json({ message: 'Welcome to backend!' });
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`);
}); 