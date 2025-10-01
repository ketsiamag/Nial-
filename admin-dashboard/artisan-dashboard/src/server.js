const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Product = require('./models/product');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));


// Routes
app.post('/api/products', async (req, res) => {
  try {
    const { name, description, price, stockQuantity, imageUrl } = req.body;
    const product = new Product({
      name,
      description,
      price,
      stockQuantity,
      imageUrl,
      createdAt: new Date(),
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: 'Failed to upload product' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});