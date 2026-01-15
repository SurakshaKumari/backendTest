import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const OrderForm = () => {
  const { products, createOrder } = useAppContext();
  const [customerName, setCustomerName] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }
    
    if (selectedItems.length === 0) {
      newErrors.items = 'Please select at least one product';
    }
    
    const hasInvalidQuantity = selectedItems.some(item => !item.quantity || item.quantity <= 0);
    if (hasInvalidQuantity) {
      newErrors.quantities = 'All quantities must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddProduct = (productId) => {
    const product = products.find(p => (p._id || p.id) === productId);
    if (!product) return;
    
    const actualId = product._id || product.id;
    const exists = selectedItems.find(item => item.productId === actualId);
    if (exists) {
      return;
    }
    
    setSelectedItems([...selectedItems, { productId: actualId, quantity: 1, product }]);
    if (errors.items) {
      setErrors(prev => ({ ...prev, items: '' }));
    }
  };

  const handleQuantityChange = (productId, quantity) => {
    setSelectedItems(selectedItems.map(item => 
      item.productId === productId 
        ? { ...item, quantity: parseInt(quantity) || 0 }
        : item
    ));
    if (errors.quantities) {
      setErrors(prev => ({ ...prev, quantities: '' }));
    }
  };

  const handleRemoveItem = (productId) => {
    setSelectedItems(selectedItems.filter(item => item.productId !== productId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const orderData = {
        customerName: customerName.trim(),
        items: selectedItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      };

      await createOrder(orderData);
      
      setCustomerName('');
      setSelectedItems([]);
      setErrors({});
    } catch (error) {
    }
  };

  const availableProducts = products.filter(
    p => !selectedItems.find(item => item.productId === (p._id || p.id))
  );

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create New Order</h2>
      
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="mb-5">
          <label htmlFor="customerName" className="block mb-2 font-medium text-gray-700">Customer Name</label>
          <input
            type="text"
            id="customerName"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.customerName) {
                setErrors(prev => ({ ...prev, customerName: '' }));
              }
            }}
            placeholder="Enter customer name"
            className={`w-full px-3 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.customerName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.customerName && <span className="text-red-500 text-xs block mt-1">{errors.customerName}</span>}
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-medium text-gray-700">Select Products</label>
          {products.length === 0 ? (
            <p className="text-gray-600 text-sm italic">No products available. Please add products first.</p>
          ) : (
            <select 
              onChange={(e) => handleAddProduct(e.target.value)}
              value=""
              disabled={availableProducts.length === 0}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">
                {availableProducts.length === 0 
                  ? 'All products selected' 
                  : 'Choose a product to add...'}
              </option>
              {availableProducts.map(product => {
                const productId = product._id || product.id;
                return (
                <option key={productId} value={productId}>
                  {product.name} - ${product.price.toFixed(2)}
                </option>
              )})}
            </select>
          )}
          {errors.items && <span className="text-red-500 text-xs block mt-1">{errors.items}</span>}
        </div>

        {selectedItems.length > 0 && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium mb-4 text-gray-800">Selected Products</h3>
            {errors.quantities && <span className="text-red-500 text-xs block mb-2">{errors.quantities}</span>}
            <div className="flex flex-col gap-3">
              {selectedItems.map(item => (
                <div key={item.productId} className="flex justify-between items-center p-3 bg-white rounded-md border border-gray-200">
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-gray-800">{item.product.name}</span>
                    <span className="text-gray-600 text-sm">${item.product.price.toFixed(2)}</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.productId, e.target.value)}
                      className="w-20 px-2 py-1.5 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.productId)}
                      className="px-3 py-1.5 bg-red-500 text-white rounded text-xs transition-colors hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button 
          type="submit" 
          className="w-full py-3.5 bg-green-500 text-white rounded-md font-medium text-base transition-colors hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={products.length === 0}
        >
          Create Order
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
