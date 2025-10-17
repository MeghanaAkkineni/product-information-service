const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productRoutes = require('../routes/products');

const app = express();
const PORT = 4000;

// Middleware to log requests using http module
app.use((req, res, next) => {
  // Log method and URL
  console.log(`${req.method} ${req.url}`);
  next();
});

// Use CORS and JSON middleware
app.use(cors());
app.use(express.json());

// Use the product routes
app.use('/products', productRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU cores: ${os.cpus().length}`);
});
