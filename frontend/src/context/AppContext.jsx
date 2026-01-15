import React, { createContext, useContext, useState, useCallback } from 'react';
import { productService, orderService } from '../services/api';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  const showToast = useCallback((message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 4000);
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const createProduct = useCallback(async (productData) => {
    try {
      setLoading(true);
      const newProduct = await productService.create(productData);
      setProducts(prev => [...prev, newProduct]);
      showToast('Product created successfully!', 'success');
      return newProduct;
    } catch (error) {
      showToast(error.message, 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const data = await orderService.getAll();
      setOrders(data);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const createOrder = useCallback(async (orderData) => {
    try {
      setLoading(true);
      const newOrder = await orderService.create(orderData);
      setOrders(prev => [...prev, newOrder]);
      showToast('Order created successfully!', 'success');
      return newOrder;
    } catch (error) {
      showToast(error.message, 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const value = {
    products,
    orders,
    loading,
    toast,
    fetchProducts,
    createProduct,
    fetchOrders,
    createOrder,
    showToast
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
