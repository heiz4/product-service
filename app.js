const express = require('express');
const requestLogger = require('./middleware/logger')
const dotenv = require('dotenv');
const productRoutes = require('./routes/products'); // Import the module

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(requestLogger);

// Mount the routes
// Any request to /api/products will be handled by productRoutes
app.use('/api/products', productRoutes);

app.listen(port, () => {
    console.log(`${process.env.SERVICE_NAME} running on http://localhost:${port}`);
});

app.use((err,req,res,next)=> {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error'});
});