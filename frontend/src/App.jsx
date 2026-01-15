import React, { useEffect, useState } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import ProductList from './components/ProductList';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import Toast from './components/Toast';
import Loader from './components/Loader';
import './index.css';

const AppContent = () => {
  const { fetchProducts, fetchOrders, loading, toast } = useAppContext();
  const [activeTab, setActiveTab] = useState('products');

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, [fetchProducts, fetchOrders]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {loading && <Loader />}
      <Toast show={toast.show} message={toast.message} type={toast.type} />
      
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-10 px-5 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Order Management System</h1>
        <p className="text-base opacity-95">Manage your products and orders efficiently</p>
      </header>

      <div className="bg-white flex justify-center gap-2 p-4 shadow-md flex-wrap">
        <button 
          className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
            activeTab === 'products' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
        <button 
          className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
            activeTab === 'orders' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          onClick={() => setActiveTab('orders')}
        >
          Create Order
        </button>
        <button 
          className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
            activeTab === 'order-list' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          onClick={() => setActiveTab('order-list')}
        >
          View Orders
        </button>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto py-8 px-5">
        {activeTab === 'products' && <ProductList />}
        {activeTab === 'orders' && <OrderForm />}
        {activeTab === 'order-list' && <OrderList />}
      </main>

      <footer className="bg-gray-800 text-white text-center py-5 mt-auto">
        <p className="text-sm opacity-80">© 2026 Order Management System</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
