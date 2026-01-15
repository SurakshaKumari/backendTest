import { ObjectId } from 'mongodb';
import { getDB } from '../config/database.js';
import { Order } from '../models/Order.js';

export const getAllOrders = async (req, res) => {
  try {
    const db = getDB();
    const orders = await db.collection('orders').find({}).toArray();
    
    const ordersWithDetails = await Promise.all(orders.map(async (order) => {
      const itemsWithDetails = await Promise.all(order.items.map(async (item) => {
        const product = await db.collection('products').findOne({ _id: new ObjectId(item.productId) });
        return {
          productId: item.productId,
          quantity: item.quantity,
          product: product ? { ...product, id: product._id } : null
        };
      }));
      
      return {
        ...order,
        id: order._id,
        items: itemsWithDetails
      };
    }));
    
    res.json(ordersWithDetails);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to retrieve orders' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();
    
    const order = await db.collection('orders').findOne({ _id: new ObjectId(id) });
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    const itemsWithDetails = await Promise.all(order.items.map(async (item) => {
      const product = await db.collection('products').findOne({ _id: new ObjectId(item.productId) });
      return {
        productId: item.productId,
        quantity: item.quantity,
        product: product ? { ...product, id: product._id } : null
      };
    }));
    
    const orderWithDetails = {
      ...order,
      id: order._id,
      items: itemsWithDetails
    };
    
    res.json(orderWithDetails);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to retrieve order' });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { customerName, items } = req.body;
    
    const order = new Order(customerName, items);
    const validationErrors = order.validate();
    
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validationErrors 
      });
    }
    
    const db = getDB();
    
    const invalidProducts = [];
    for (const item of items) {
      const product = await db.collection('products').findOne({ _id: new ObjectId(item.productId) });
      if (!product) {
        invalidProducts.push(item.productId);
      }
    }
    
    if (invalidProducts.length > 0) {
      return res.status(400).json({ 
        error: 'Invalid product IDs', 
        details: `Products not found: ${invalidProducts.join(', ')}` 
      });
    }
    
    const newOrder = {
      customerName: order.customerName,
      date: order.date,
      items: order.items,
      createdAt: new Date()
    };
    
    const result = await db.collection('orders').insertOne(newOrder);
    newOrder.id = result.insertedId;
    newOrder._id = result.insertedId;
    
    const itemsWithDetails = await Promise.all(newOrder.items.map(async (item) => {
      const product = await db.collection('products').findOne({ _id: new ObjectId(item.productId) });
      return {
        productId: item.productId,
        quantity: item.quantity,
        product: product ? { ...product, id: product._id } : null
      };
    }));
    
    res.status(201).json({
      ...newOrder,
      items: itemsWithDetails
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};
