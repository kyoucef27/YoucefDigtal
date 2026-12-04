import { useState, useEffect } from 'react';
import { API_URL } from '../lib/api';

const authHeaders = () => {
  const token = localStorage.getItem('authToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const normalizeOrder = (order) => ({
  ...order,
  id: String(order.id),
  date: order.createdAt || order.timestamp,
  trackingSteps: (order.statusHistory || []).map((step) => ({
    status: step.status,
    date: step.timestamp,
    completed: true,
  })),
  items: (order.items || []).map((item) => ({
    ...item,
    name: item.product?.name || `Product ${item.productId}`,
    price: item.product?.price || 0,
    platform: item.product?.platform || '',
    deliveryMethod: item.product?.deliveryMethod || 'email',
    stock: item.product?.stock,
  })),
});

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/order`, {
        headers: authHeaders(),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch orders.');
      }
      setOrders((data.orders || []).map(normalizeOrder));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to fetch orders.');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData) => {
    setLoading(true);
    setError('');

    try {
      const idempotencyKey =
        sessionStorage.getItem('activeOrderIdempotencyKey') || crypto.randomUUID();
      sessionStorage.setItem('activeOrderIdempotencyKey', idempotencyKey);

      const response = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
          ...authHeaders(),
        },
        body: JSON.stringify({ order: orderData }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create order.');
      }

      sessionStorage.removeItem('activeOrderIdempotencyKey');
      const order = normalizeOrder(data.order);
      setOrders((previous) => [order, ...previous.filter((existing) => existing.id !== order.id)]);
      return { success: true, order };
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Failed to create order.';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`${API_URL}/api/order/status/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update order status.');
      }

      const order = normalizeOrder(data.order);
      setOrders((previous) => previous.map((entry) => entry.id === order.id ? order : entry));
      setError('');
      return { success: true };
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : 'Failed to update order status.';
      setError(message);
      return { success: false, error: message };
    }
  };

  const getOrderById = (orderId) => orders.find((order) => order.id === String(orderId));
  const getOrdersByStatus = (status) => orders.filter((order) => order.status === status);

  useEffect(() => {
    void fetchOrders();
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
    refetch: fetchOrders,
  };
};
