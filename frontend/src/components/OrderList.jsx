import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const OrderList = () => {
  const { orders } = useAppContext();
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [sortBy, setSortBy] = useState('date-desc');
  const [filterCustomer, setFilterCustomer] = useState('');

  const calculateOrderTotal = (order) => {
    return order.items.reduce((total, item) => {
      const price = item.product ? item.product.price : 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const toggleExpand = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  let filteredOrders = orders;
  if (filterCustomer.trim()) {
    filteredOrders = orders.filter(order => 
      order.customerName.toLowerCase().includes(filterCustomer.toLowerCase())
    );
  }

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'date-asc':
        return new Date(a.date) - new Date(b.date);
      case 'date-desc':
        return new Date(b.date) - new Date(a.date);
      case 'customer-asc':
        return a.customerName.localeCompare(b.customerName);
      case 'customer-desc':
        return b.customerName.localeCompare(a.customerName);
      case 'total-asc':
        return calculateOrderTotal(a) - calculateOrderTotal(b);
      case 'total-desc':
        return calculateOrderTotal(b) - calculateOrderTotal(a);
      default:
        return 0;
    }
  });

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Orders</h2>
      
      <div className="flex gap-4 mb-6 flex-wrap">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label htmlFor="filter" className="font-medium text-gray-700 text-sm">Filter by Customer:</label>
          <input
            type="text"
            id="filter"
            placeholder="Search customer name..."
            value={filterCustomer}
            onChange={(e) => setFilterCustomer(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label htmlFor="sort" className="font-medium text-gray-700 text-sm">Sort by:</label>
          <select 
            id="sort"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date-desc">Date (Newest First)</option>
            <option value="date-asc">Date (Oldest First)</option>
            <option value="customer-asc">Customer (A-Z)</option>
            <option value="customer-desc">Customer (Z-A)</option>
            <option value="total-asc">Total (Low to High)</option>
            <option value="total-desc">Total (High to Low)</option>
          </select>
        </div>
      </div>

      {sortedOrders.length === 0 ? (
        <p className="text-center text-gray-500 py-10 text-base">
          {filterCustomer ? 'No orders found matching your search.' : 'No orders yet. Create your first order!'}
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {sortedOrders.map(order => {
            const orderId = order._id || order.id;
            const isExpanded = expandedOrderId === orderId;
            const total = calculateOrderTotal(order);
            
            return (
              <div key={orderId} className="border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-lg">
                <div 
                  className="flex justify-between items-center p-5 cursor-pointer bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
                  onClick={() => toggleExpand(orderId)}
                >
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{order.customerName}</h3>
                    <span className="text-sm opacity-90">{formatDate(order.date)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold">${total.toFixed(2)}</span>
                    <span className="text-sm opacity-90">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </span>
                    <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded transition-colors text-base">
                      {isExpanded ? '▲' : '▼'}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-5 bg-gray-50">
                    <h4 className="text-lg font-medium mb-3 text-gray-800">Order Details</h4>
                    <div className="text-gray-600 text-sm mb-4">Order ID: {orderId}</div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse bg-white rounded-md overflow-hidden">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="p-3 text-left font-semibold text-gray-700">Product</th>
                            <th className="p-3 text-left font-semibold text-gray-700">Price</th>
                            <th className="p-3 text-left font-semibold text-gray-700">Quantity</th>
                            <th className="p-3 text-left font-semibold text-gray-700">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items.map((item, index) => {
                            const product = item.product;
                            const subtotal = product ? product.price * item.quantity : 0;
                            
                            return (
                              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="p-3">{product ? product.name : 'Unknown Product'}</td>
                                <td className="p-3">${product ? product.price.toFixed(2) : '0.00'}</td>
                                <td className="p-3">{item.quantity}</td>
                                <td className="p-3">${subtotal.toFixed(2)}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                        <tfoot>
                          <tr className="bg-gray-100 font-bold">
                            <td colSpan="3" className="p-3">Total</td>
                            <td className="p-3">${total.toFixed(2)}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderList;
