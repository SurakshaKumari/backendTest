import { ObjectId } from 'mongodb';
import { getDB } from '../config/database.js';
import { Product } from '../models/Product.js';

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const db = getDB();
    const products = await db.collection('products').find({}).toArray();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to retrieve products' });
  }
};

// Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();
    
    const product = await db.collection('products').findOne({ _id: new ObjectId(id) });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    product.id = product._id;
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to retrieve product' });
  }
};

// Create new product
export const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;
    
    const product = new Product(name, price);
    const validationErrors = product.validate();
    
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validationErrors 
      });
    }
    
    const db = getDB();
    const newProduct = {
      name: product.name,
      price: product.price,
      createdAt: new Date()
    };
    
    const result = await db.collection('products').insertOne(newProduct);
    newProduct.id = result.insertedId;
    newProduct._id = result.insertedId;
    
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
};
