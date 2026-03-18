//Load environment variables
require('dotenv').config();

//Import express
const express = require('express');

//Import database connection
const connectDB = require('./config/db');

//Create express app
const app = express();

//Connect to MongoDB
connectDB();

//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Serve static files
app.use(express.static('public'));
//Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
//Test route
app.get('/api/test', (req, res) => {
    res.json({ 
        message: 'Server is working!',
        database: 'MongoDB connected',
        timestamp: new Date()
    });
});
//Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📝 Test API: http://localhost:${PORT}/api/test`);
});