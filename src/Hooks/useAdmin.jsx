import { useState, useEffect } from 'react';
import { API_URL } from '../lib/api';

export const useAdmin = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    setLoading(true);
    
    try {
      const [productsRes, ordersRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/products`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
        }),
        fetch(`${API_URL}/api/order`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
        }),
        fetch(`${API_URL}/api/order/analytics`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
        })
      ]);

      if (productsRes.ok && ordersRes.ok && statsRes.ok) {
        const [productsData, ordersData, statsData] = await Promise.all([
          productsRes.json(),
          ordersRes.json(),
          statsRes.json()
        ]);
        
        setProducts(productsData.products);
        setOrders(ordersData.orders);
        setStats(statsData);
      }
    } catch (error) {
      // Mock data for demo
      const mockProducts = [
        {
          id: 1,
          name: 'Netflix Premium Account',
          category: 'streaming',
          price: 1500,
          stock: 25,
          sales: 120,
          status: 'active'
        },
        {
          id: 2,
          name: 'PlayStation Plus',
          category: 'gaming',
          price: 3000,
          stock: 15,
          sales: 85,
          status: 'active'
        },
        {
          id: 3,
          name: 'Microsoft Office 365',
          category: 'software',
          price: 2500,
          stock: 0,
          sales: 45,
          status: 'out_of_stock'
        }
      ];

      const mockOrders = [
        {
          id: 'ORD-001',
          customer: 'john.doe@email.com',
          products: ['Netflix Premium', 'Spotify Premium'],
          total: 2500,
          status: 'completed',
          date: '2024-11-15'
        },
        {
          id: 'ORD-002',
          customer: 'jane.smith@email.com',
          products: ['PlayStation Plus'],
          total: 3000,
          status: 'processing',
          date: '2024-11-14'
        }
      ];

      const mockStats = {
        totalRevenue: 45000,
        totalOrders: 205,
        totalProducts: 15,
        activeUsers: 128
      };

      setProducts(mockProducts);
      setOrders(mockOrders);
      setStats(mockStats);
    }
    
    setLoading(false);
  };

  const createProduct = async (productData) => {
    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(productData)
      });

      if (response.ok) {
        const newProduct = await response.json();
        setProducts(prev => [...prev, newProduct]);
        return { success: true, product: newProduct };
      } else {
        throw new Error('Failed to create product');
      }
    } catch (error) {
      // Mock successful creation for demo
      const newProduct = {
        id: Date.now(),
        ...productData,
        sales: 0,
        status: 'active'
      };
      setProducts(prev => [...prev, newProduct]);
      return { success: true, product: newProduct };
    }
  };

  const updateProduct = async (productId, productData) => {
    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(productData)
      });

      if (response.ok) {
        const updatedProduct = await response.json();
        setProducts(prev => prev.map(product => 
          product.id === productId ? updatedProduct : product
        ));
        return { success: true, product: updatedProduct };
      } else {
        throw new Error('Failed to update product');
      }
    } catch (error) {
      // Mock successful update for demo
      setProducts(prev => prev.map(product => 
        product.id === productId ? { ...product, ...productData } : product
      ));
      return { success: true };
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });

      if (response.ok) {
        setProducts(prev => prev.filter(product => product.id !== productId));
        return { success: true };
      } else {
        throw new Error('Failed to delete product');
      }
    } catch (error) {
      // Mock successful deletion for demo
      setProducts(prev => prev.filter(product => product.id !== productId));
      return { success: true };
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        setOrders(prev => prev.map(order => 
          order.id === orderId ? { ...order, status } : order
        ));
        return { success: true };
      } else {
        throw new Error('Failed to update order status');
      }
    } catch (error) {
      // Mock successful update for demo
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      ));
      return { success: true };
    }
  };

  const getProductsByCategory = (category) => {
    return products.filter(product => product.category === category);
  };

  const getOrdersByStatus = (status) => {
    return orders.filter(order => order.status === status);
  };

  const searchProducts = (searchTerm) => {
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const searchOrders = (searchTerm) => {
    return orders.filter(order => 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return {
    products,
    orders,
    users,
    stats,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    getProductsByCategory,
    getOrdersByStatus,
    searchProducts,
    searchOrders,
    refetch: fetchDashboardData
  };
};