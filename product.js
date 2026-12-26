const express = require('express');
const app = express();
const port = 3050;

// Middleware to parse JSON requests
app.use(express.json());


// in-memory data store for products
let nextId = 4;
let products = [
  { 
    id: 1,
     name: 'Iphone 17 pro max',
     brand: 'Apple',
     price: 900,
    storage: '1TB',
      color: 'black',
      instock: true,
    },

  {
     id: 2, 
    name: 'Galaxy S23',
    brand: 'Samsung',
    price: '250',
    storage: '256GB',
    color: 'white',
    instock: true, 
  },

  { 
    id: 3,
     name: 'iphone 12', 
     brand: 'Apple',
     price: '300',
     storage: '128GB',
      color: 'black',
      instock: false,
    }
];
// New product
app.post('/products', (req, res) => {
  const { name, brand, price, storage, color, instock } = req.body;
  if (!name || !brand || !price || !storage || !color || instock === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const newProduct = {
    id: nextId++,
    name,
    brand: brand || 'Apple', 
    price,
    storage: storage || '128GB',
    color: color || 'black',
    instock: instock !== undefined ? instock : true,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
     // Get all products
app.get('/products', (req, res) => {
  res.status(200).json(products);
});
   // Get a product by ID
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.status(200).json(product);
});
  // Update a product by ID
app.put('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === productId);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const { name, brand, price, storage, color, instock } = req.body;
  const existingProduct = products[productIndex];
  products[productIndex] = {
    ...existingProduct,
    name: name !== undefined ? name : existingProduct.name,
    brand: brand !== undefined ? brand : existingProduct.brand,
    price: price !== undefined ? price : existingProduct.price,
    storage: storage !== undefined ? storage : existingProduct.storage,
    color: color !== undefined ? color : existingProduct.color,
    instock: instock !== undefined ? instock : existingProduct.instock,
  };
  res.status(200).json(products[productIndex]);
 
});
  // Delete a product by ID
app.delete('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === productId);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  products.splice(productIndex, 1);
  res.status(200).json({ message: 'Product deleted successfully' });
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});