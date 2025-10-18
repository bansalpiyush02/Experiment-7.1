// Connecting React Frontend to Express API Using Axios
// This example demonstrates fetching data from an Express backend.

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, AlertCircle } from 'lucide-react';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch product data from backend API
    axios.get('http://localhost:5000/api/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch products. Please try again.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
        <span className="ml-2 text-gray-600">Loading products...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-red-500">
        <AlertCircle className="w-8 h-8 mb-2" />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product, index) => (
        <Card key={index} className="shadow-md hover:shadow-lg transition">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-600">Price: ${product.price}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* ------------------------- Express.js Backend -------------------------
// Save this as server.js and run separately with `node server.js`

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// Sample API route
app.get('/api/products', (req, res) => {
  const products = [
    { name: 'Laptop', price: 750 },
    { name: 'Headphones', price: 120 },
    { name: 'Keyboard', price: 60 },
    { name: 'Mouse', price: 45 }
  ];
  res.json(products);
});

app.listen(5000, () => console.log('Express API running on http://localhost:5000'));

------------------------------------------------------------------------
Setup Instructions:
1. Create a React app:
   npx create-react-app frontend
   cd frontend
   npm install axios

2. Replace App.js content with the React code above (or import ProductList).

3. Create server.js for the Express API and run it:
   npm init -y && npm install express cors
   node server.js

4. Start the React app:
   npm start

5. Visit http://localhost:3000 to see products fetched from the backend API.
*/