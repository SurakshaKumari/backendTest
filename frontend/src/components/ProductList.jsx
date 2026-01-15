import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ProductList = () => {
  const { products, createProduct } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '' });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }
    
    if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) < 0) {
      newErrors.price = 'Valid price is required (must be a positive number)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await createProduct({
        name: formData.name.trim(),
        price: parseFloat(formData.price)
      });
      setFormData({ name: '', price: '' });
      setErrors({});
      setShowForm(false);
    } catch (error) {
      // Error is handled by context
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Products</h2>
        <button 
          className="px-5 py-2.5 bg-blue-500 text-white rounded-md font-medium transition-colors hover:bg-blue-600"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <form className="bg-gray-50 p-5 rounded-lg mb-6" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block mb-1.5 font-medium text-gray-700">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className={`w-full px-3 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <span className="text-red-500 text-xs block mt-1">{errors.name}</span>}
          </div>

          <div className="mb-4">
            <label htmlFor="price" className="block mb-1.5 font-medium text-gray-700">Price</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full px-3 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.price ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.price && <span className="text-red-500 text-xs block mt-1">{errors.price}</span>}
          </div>

          <button type="submit" className="px-5 py-2.5 bg-green-500 text-white rounded-md font-medium transition-colors hover:bg-green-600">
            Create Product
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-10 text-base">No products available. Add your first product!</p>
        ) : (
          products.map(product => {
            const productId = product._id || product.id;
            return (
            <div key={productId} className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-5 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-2xl font-bold my-2">${product.price.toFixed(2)}</p>
              <span className="text-xs opacity-80">ID: {productId}</span>
            </div>
          )})
        )}
      </div>
    </div>
  );
};

export default ProductList;
