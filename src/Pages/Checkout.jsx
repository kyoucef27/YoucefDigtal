import React from "react";
import { usePop } from '../Hooks/PopOverHook'
import { useNavigate } from 'react-router-dom';
import { PiArrowBendUpLeftFill } from "react-icons/pi";
import { useCart } from '../Hooks/Hooks';
import { FaRegTrashAlt } from "react-icons/fa";
import { FiPlus, FiMinus } from "react-icons/fi";
import { API_URL, resolveAssetUrl } from '../lib/api';

const Checkout = ({ cartItems }) => {
    const navigate = useNavigate();
    const gotoMain = () => {
        setTimeout(() => navigate('/'), 0);
    }
    const { calculateTotal } = usePop();
    const {
        ClearCart,
        clearCartItem,
        handleAddToCart,
        decreaseQuantity
    } = useCart();

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        try {
            const form = document.getElementById('checkout-form');
            const userInfo = {
                name: form.name.value,
                email: form.email.value,
                phone: form.phone.value,
                city: form.city.value,
                address: form.address.value
            };

            const cartTotal = calculateTotal(cartItems);
            const idempotencyKey = sessionStorage.getItem('activeOrderIdempotencyKey') || crypto.randomUUID();
            sessionStorage.setItem('activeOrderIdempotencyKey', idempotencyKey);

            const token = localStorage.getItem('authToken');
            const res = await fetch(`${API_URL}/api/order`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Idempotency-Key": idempotencyKey,
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({
                    order: {
                        items: cartItems.map(item => ({
                            productId: String(item._id || item.id),
                            name: item.name,
                            price: item.price,
                            quantity: item.quantity || 1,
                            specid: item.specid || String(item.id || item._id)
                        })),
                        total: Number(cartTotal),
                        customer: userInfo,
                        timestamp: new Date().toISOString(),
                        orderType: 'digital'
                    }
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || `Server responded with status: ${res.status}`);
            if (data.success) {
                sessionStorage.removeItem('activeOrderIdempotencyKey');
                alert("Order placed successfully!");
                ClearCart();
                setTimeout(() => navigate('/'), 0);  

            } else {
                alert("Failed to place order: " + (data.message || "Unknown error"));
            }
        } catch (error) {
            console.error("Error placing order:", error);
            alert("Failed to place order: " + error.message);
        }
    };

    const handleDel = (id) => {
        clearCartItem(id);
    }

    const groupedItems = cartItems.reduce((acc, item) => {
        const existingItemIndex = acc.findIndex(i => i.id === item.specid);
        if (existingItemIndex >= 0) {
            return acc;
        } else {
            acc.push(item);
        }
        return acc;
    }, []);

    return (
        <div className="max-w-4xl mx-auto my-10 bg-white p-8 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-6">
                <button className="font-bold text-gray-800 flex items-center hover:text-indigo-600 transition-colors" onClick={gotoMain}>
                    <PiArrowBendUpLeftFill className="mr-2" size={20} />
                    Continue Shopping
                </button>
                <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <div className="bg-white rounded-lg mb-6">
                        <h3 className="text-lg font-semibold mb-4 pb-2 border-b">Your Cart ({cartItems.length} items)</h3>

                        {cartItems.length === 0 ? (
                            <div className="text-center py-10">
                                <p className="text-gray-500">Your cart is empty</p>
                                <button
                                    onClick={gotoMain}
                                    className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
                                >
                                    Shop Now
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {groupedItems.map((item) => (
                                    <div key={item.specid} className="flex border-b pb-4 mb-4">
                                        <div className="w-24 h-24 flex-shrink-0">
                                            <img
                                                src={resolveAssetUrl(item.pictures?.[0]) || '/product-placeholder.svg'}
                                                alt={item.name}
                                                className="w-full h-full object-cover rounded"
                                            />
                                        </div>
                                        <div className="ml-4 flex-grow">
                                            <div className="flex justify-between">
                                                <h4 className="text-gray-800 font-medium">{item.name}</h4>
                                                <button
                                                    className="text-red-500 hover:text-red-700"
                                                    onClick={() => handleDel(item.specid)}
                                                >
                                                    <FaRegTrashAlt />
                                                </button>
                                            </div>
                                            <p className="text-indigo-600 font-medium mt-1">{item.price} DA</p>

                                            <div className="flex items-center mt-2">
                                                <div className="flex items-center border rounded">
                                                    <button
                                                        className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                                                        onClick={() => decreaseQuantity(item.specid)}
                                                    >
                                                        <FiMinus size={14} />
                                                    </button>
                                                    <span className="px-2 py-1 font-medium">{item.quantity || 1}</span>
                                                    <button
                                                        className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                                                        onClick={() => handleAddToCart(item)}
                                                        disabled={Number.isFinite(Number(item.stock)) && item.quantity >= item.stock}
                                                    >
                                                        <FiPlus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="ml-4 flex items-center">
                                            <span className="font-semibold">{item.price * (item.quantity || 1)} DA</span>
                                        </div>
                                    </div>
                                ))}

                                <div className="flex justify-end">
                                    <button
                                        onClick={ClearCart}
                                        type="button"
                                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                            <p className="text-sm text-blue-800">
                                <strong>Digital Delivery:</strong> Your purchase will be delivered instantly to your email address after payment confirmation.
                            </p>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-2">Delivery Information</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email <span className="text-xs text-gray-500">(Delivery address)</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label htmlFor="city" className="block text-sm font-medium text-gray-700">City/Country <span className="text-xs text-gray-500">(Optional)</span></label>
                                <input
                                    type="text"
                                    id="city"
                                    name="city"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                                Additional Notes <span className="text-xs text-gray-500">(Optional)</span>
                            </label>
                            <textarea
                                id="address"
                                name="address"
                                rows="3"
                                placeholder="Any special instructions or notes..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            ></textarea>
                        </div>
                    </form>
                </div>

                <div className="md:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-6">
                        <h3 className="text-lg font-semibold mb-4 pb-2 border-b">Order Summary</h3>

                        <div className="space-y-3 mb-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span>{calculateTotal(cartItems)} DA</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                                <span>Delivery Fee</span>
                                <span className="font-medium">FREE</span>
                            </div>
                            <div className="flex justify-between font-bold border-t pt-3">
                                <span className="text-gray-900">Total</span>
                                <span className="text-lg text-indigo-600">{calculateTotal(cartItems)} DA</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            disabled={cartItems.length === 0}
                            className={`w-full py-3 px-4 rounded-md font-medium text-white ${cartItems.length === 0
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-indigo-600 hover:bg-indigo-700'
                                }`}
                            onClick={handlePlaceOrder}
                        >
                            Place Order
                        </button>

                        <p className="text-xs text-gray-500 text-center mt-4">
                            By placing your order, you agree to our Terms of Service and Privacy Policy
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;