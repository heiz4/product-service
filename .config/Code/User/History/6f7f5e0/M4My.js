require('dotenv').config(); // Load environment variables
const express = require('express');
const app = express();
// Use the port from .env or default to 3000 if not found
const port = process.env.PORT || 3000;
const serviceName = process.env.SERVICE_NAME || 'unknown-service';
// Middleware to parse JSON bodies (Replaces body-parser)
app.use(express.json());
// Health Check Endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});
app.listen(port, () => {
    console.log(`${serviceName} running on port ${port}`);
});