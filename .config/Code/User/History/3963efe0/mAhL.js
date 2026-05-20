const express = require('express');
const dotenv = require('dotenv');
const productRoutes = require('./routes/products'); //Import the module
// Load config
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware to parse JSON bodies
app.use(express.json());

app.listen(port, ()=> {
    console.log('${process.env.SERVICE_NAME} running on http://localhost:${port}');

});
// API Key Middleware
const checkApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== process.env.API_SECRET) {
        return res.status(403).json({ message: 'Forbidden: Invalid API Key'
});
    }
    next();
};


// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', service: process.env.SERVICE_NAME });
});

app.listen(port, () => {
    console.log(`${process.env.SERVICE_NAME} running on http://localhost:${port}`);
});




