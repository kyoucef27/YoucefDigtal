import { useState, useEffect } from 'react';
import { API_URL } from '../lib/api';

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/api/order`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders);
      } else {
        throw new Error('Failed to fetch orders');
      }
    } catch (error) {
      // Mock orders for demo
      const mockOrders = [
        {
          id: 'ORD-001',
          date: '2024-11-15',
          total: 2500,
          status: 'delivered',
          trackingSteps: [
            { status: 'confirmed', date: '2024-11-15 10:30', completed: true },
            { status: 'processing', date: '2024-11-15 11:00', completed: true },
            { status: 'delivered', date: '2024-11-15 11:15', completed: true }
          ],
          items: [
            { 
              name: 'Netflix Premium Account', 
              price: 1500, 
              platform: 'Netflix',
              deliveryMethod: 'email',
              accountDetails: {
                email: 'premium.user@netflix.com',
                password: 'SecurePass123'
              }
            },
            { 
              name: 'Spotify Premium', 
              price: 1000, 
              platform: 'Spotify',
              deliveryMethod: 'email',
              accountDetails: {
                email: 'premium.user@spotify.com',
                password: 'MusicPass456'
              }
            }
          ]
        },
        {
          id: 'ORD-002',
          date: '2024-11-14',
          total: 3000,
          status: 'processing',
          trackingSteps: [
            { status: 'confirmed', date: '2024-11-14 15:20', completed: true },
            { status: 'processing', date: '2024-11-14 15:25', completed: true },
            { status: 'delivered', date: '', completed: false }
          ],
          items: [
            { 
              name: 'PlayStation Plus', 
              price: 3000, 
              platform: 'PlayStation',
              deliveryMethod: 'code',
              redeemCode: 'PSPLUS-XXXX-YYYY-ZZZZ'
            }
          ]
        }
      ];
      setOrders(mockOrders);
    }
    
    setLoading(false);
  };

  const createOrder = async (orderData) => {
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const newOrder = await response.json();
        setOrders(prev => [newOrder, ...prev]);
        return { success: true, order: newOrder };
      } else {
        throw new Error('Failed to create order');
      }
    } catch (error) {
      // Mock successful order creation for demo
      const newOrder = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        total: orderData.total,
        status: 'confirmed',
        items: orderData.items,
        trackingSteps: [
          { status: 'confirmed', date: new Date().toISOString(), completed: true },
          { status: 'processing', date: '', completed: false },
          { status: 'delivered', date: '', completed: false }
        ]
      };
      
      setOrders(prev => [newOrder, ...prev]);
      setLoading(false);
      return { success: true, order: newOrder };
    }
    
    setLoading(false);
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`${API_URL}/api/order/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        setOrders(prev => prev.map(order => 
          order.id === orderId 
            ? { ...order, status }
            : order
        ));
        return { success: true };
      } else {
        throw new Error('Failed to update order status');
      }
    } catch (error) {
      // Mock successful update for demo
      setOrders(prev => prev.map(order => 
        order.id === orderId 
          ? { ...order, status }
          : order
      ));
      return { success: true };
    }
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const getOrdersByStatus = (status) => {
    return orders.filter(order => order.status === status);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrderStatus,
    getOrderById,
    getOrdersByStatus,
    refetch: fetchOrders
  };
};