import React, { useState } from 'react';
import { Package, Check, Clock, Truck, Mail, Download, ArrowLeft, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';
import { useOrders } from '../Hooks/useOrders';

const OrderTracking = () => {
  const { orders, loading, error } = useOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status, completed) => {
    if (completed) {
      return <Check className="w-5 h-5 text-green-600" />;
    }
    
    switch (status) {
      case 'confirmed': return <Package className="w-5 h-5 text-blue-600" />;
      case 'processing': return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'delivered': return <Mail className="w-5 h-5 text-green-600" />;
      default: return <Package className="w-5 h-5 text-gray-400" />;
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-white rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
                <p className="text-gray-600">Order #{selectedOrder.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Order Timeline */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-xl font-semibold mb-6">Order Status</h3>
                  
                  <div className="space-y-6">
                    {selectedOrder.trackingSteps.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4"
                      >
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-green-100' : 'bg-gray-100'
                        }`}>
                          {getStatusIcon(step.status, step.completed)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-semibold capitalize ${
                              step.completed ? 'text-green-700' : 'text-gray-500'
                            }`}>
                              {step.status}
                            </h4>
                            {step.date && (
                              <span className="text-sm text-gray-500">
                                {new Date(step.date).toLocaleString()}
                              </span>
                            )}
                          </div>
                          
                          <p className="text-gray-600 text-sm mt-1">
                            {step.status === 'confirmed' && 'Your order has been confirmed and is being prepared.'}
                            {step.status === 'processing' && 'We are preparing your digital products for delivery.'}
                            {step.status === 'delivered' && 'Your digital products have been delivered to your email.'}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Digital Products */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-xl font-semibold mb-6">Digital Products</h3>
                  
                  <div className="space-y-4">
                    {selectedOrder.items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-lg">{item.name}</h4>
                            <p className="text-gray-600">{item.platform}</p>
                            <p className="text-sm text-gray-500 capitalize">
                              Delivery: {item.deliveryMethod.replace('_', ' ')}
                            </p>
                            <p className="text-sm text-gray-500">
                              Remaining stock: {Number.isInteger(item.stock) ? item.stock : 'Unavailable'}
                            </p>
                          </div>
                          <span className="font-semibold text-lg">{item.price.toLocaleString()} DA</span>
                        </div>

                        {selectedOrder.status === 'delivered' && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <h5 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                              <Download className="w-5 h-5" />
                              Product Details
                            </h5>
                            
                            {item.accountDetails && (
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-green-700">Email:</span>
                                  <div className="flex items-center gap-2">
                                    <code className="bg-white px-2 py-1 rounded text-sm">
                                      {item.accountDetails.email}
                                    </code>
                                    <button 
                                      onClick={() => copyToClipboard(item.accountDetails.email)}
                                      className="text-green-600 hover:text-green-800"
                                    >
                                      Copy
                                    </button>
                                  </div>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-green-700">Password:</span>
                                  <div className="flex items-center gap-2">
                                    <code className="bg-white px-2 py-1 rounded text-sm">
                                      {item.accountDetails.password}
                                    </code>
                                    <button 
                                      onClick={() => copyToClipboard(item.accountDetails.password)}
                                      className="text-green-600 hover:text-green-800"
                                    >
                                      Copy
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.redeemCode && (
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-green-700">Redeem Code:</span>
                                <div className="flex items-center gap-2">
                                  <code className="bg-white px-2 py-1 rounded text-sm">
                                    {item.redeemCode}
                                  </code>
                                  <button 
                                    onClick={() => copyToClipboard(item.redeemCode)}
                                    className="text-green-600 hover:text-green-800"
                                  >
                                    Copy
                                  </button>
                                </div>
                              </div>
                            )}

                            {item.licenseKey && (
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-green-700">License Key:</span>
                                <div className="flex items-center gap-2">
                                  <code className="bg-white px-2 py-1 rounded text-sm">
                                    {item.licenseKey}
                                  </code>
                                  <button 
                                    onClick={() => copyToClipboard(item.licenseKey)}
                                    className="text-green-600 hover:text-green-800"
                                  >
                                    Copy
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {selectedOrder.status !== 'delivered' && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-yellow-800 text-sm flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              Product details will be available once the order is delivered.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
                  <h3 className="text-xl font-semibold mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span>Order ID:</span>
                      <span className="font-semibold">{selectedOrder.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span>{new Date(selectedOrder.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className={`px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                        {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-4">
                      <span>Total:</span>
                      <span>{selectedOrder.total.toLocaleString()} DA</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-cyan-700 transition-all">
                      Download Invoice
                    </button>
                    <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Tracking</h1>
            <p className="text-gray-600">Track your digital product orders and access your purchases</p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search orders by ID or product name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>

          {/* Orders List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : filteredOrders.length > 0 ? (
            <div className="space-y-6">
              {filteredOrders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-all"
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">Order #{order.id}</h3>
                      <p className="text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Products:</p>
                      <div className="space-y-1">
                        {order.items.map((item, index) => (
                          <p key={index} className="text-gray-700">{item.name}</p>
                        ))}
                      </div>
                    </div>
                    <div className="text-md-right">
                      <p className="text-sm text-gray-500 mb-2">Total Amount:</p>
                      <p className="text-2xl font-bold text-gray-900">{order.total.toLocaleString()} DA</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {order.status === 'delivered' ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          Products delivered - Click to access
                        </>
                      ) : order.status === 'processing' ? (
                        <>
                          <Clock className="w-4 h-4 text-yellow-600" />
                          Order being processed
                        </>
                      ) : (
                        <>
                          <Package className="w-4 h-4 text-blue-600" />
                          Order confirmed
                        </>
                      )}
                    </div>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      View Details →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-500">You haven't placed any orders yet or no orders match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;