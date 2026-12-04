import React, { useState } from 'react'
import { useCart } from '../Hooks/Hooks'
import { useAuth } from '../Hooks/useAuth'
import { usePop } from '../Hooks/PopOverHook'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, X, Trash2, Plus, Minus } from 'lucide-react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { resolveAssetUrl } from '../lib/api'

const Cart = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const {
        PopOverGen,
        calculateTotal
    } = usePop()
    const {
        cartItems,
        cartItemsNumber,
        ClearCart,
        clearCartItem,
        decreaseQuantity,
        handleAddToCart
    } = useCart();
    const { user } = useAuth();

    const getCartCount = () => cartItemsNumber;
    const getCartTotal = () => calculateTotal(cartItems);

    const handleCheckout = () => {
        setIsOpen(false);
        navigate('/checkout');
    };

    return (
        <>
            {/* Cart Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 hover:bg-white/60 rounded-full transition-colors"
                aria-label="Shopping Cart"
            >
                <ShoppingCart className="text-purple-600" size={22} />
                {user && getCartCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {getCartCount()}
                    </span>
                )}
            </button>

            {/* Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <Motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-black/50 z-[9998]"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Sidebar */}
                        <Motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed right-0 top-0 h-screen w-full sm:w-96 bg-white shadow-2xl z-[9999] flex flex-col"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-cyan-50 flex-shrink-0">
                                <div className="flex items-center gap-2">
                                    <ShoppingCart className="text-purple-600" size={24} />
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Shopping Cart ({user ? getCartCount() : 0})
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white rounded-full transition-colors"
                                >
                                    <X size={24} className="text-gray-600" />
                                </button>
                            </div>

                            {/* Cart Items */}
                            <div className="flex-1 overflow-y-auto p-4 bg-white min-h-0">
                                {!user ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center bg-white">
                                        <ShoppingCart size={64} className="text-gray-300 mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Sign in to view your cart</h3>
                                        <p className="text-gray-500 mb-6">Your saved cart is available after you sign in.</p>
                                        <Link
                                            to="/login"
                                            onClick={() => setIsOpen(false)}
                                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                                        >
                                            Sign in
                                        </Link>
                                        <Link
                                            to="/signup"
                                            onClick={() => setIsOpen(false)}
                                            className="mt-3 text-purple-600 hover:text-purple-700 font-medium"
                                        >
                                            Create an account
                                        </Link>
                                    </div>
                                ) : cartItems.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center bg-white">
                                        <ShoppingCart size={64} className="text-gray-300 mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Your cart is empty</h3>
                                        <p className="text-gray-500 mb-6">Add some products to get started!</p>
                                        <button
                                            onClick={() => {
                                                setIsOpen(false);
                                                navigate('/Products');
                                            }}
                                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                                        >
                                            Browse Products
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {cartItems.map((item) => {
                                            const itemId = item.specid || item.id || item._id;
                                            return (
                                            <div key={itemId} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                                                <div className="flex gap-3">
                                                    <img
                                                        src={resolveAssetUrl(item.pictures?.[0]) || '/product-placeholder.svg'}
                                                        alt={item.name}
                                                        className="w-20 h-20 object-cover rounded-lg"
                                                    />
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.name}</h3>
                                                        <p className="text-purple-600 font-bold text-sm">{item.price} DA</p>
                                                        
                                                        {/* Quantity Controls */}
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <button
                                                                onClick={() => decreaseQuantity(itemId)}
                                                                className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                                                            >
                                                                <Minus size={14} />
                                                            </button>
                                                            <span className="text-sm font-medium w-8 text-center">{item.quantity || 1}</span>
                                                            <button
                                                                onClick={() => handleAddToCart(item)}
                                                                disabled={Number.isFinite(Number(item.stock)) && item.quantity >= item.stock}
                                                                className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                                                            >
                                                                <Plus size={14} />
                                                            </button>
                                                            <button
                                                                onClick={() => clearCartItem(itemId)}
                                                                className="ml-auto p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                                                title="Remove item"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            {user && cartItems.length > 0 && (
                                <div className="border-t border-gray-200 p-4 bg-gray-50 space-y-3">
                                    <div className="flex justify-between items-center text-lg font-bold">
                                        <span>Total:</span>
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-600">
                                            {getCartTotal()} DA
                                        </span>
                                    </div>
                                    
                                    <button
                                        onClick={handleCheckout}
                                        className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-bold hover:shadow-lg transition-all"
                                    >
                                        Proceed to Checkout
                                    </button>
                                    
                                    <button
                                        onClick={ClearCart}
                                        className="w-full py-2 bg-white border border-red-300 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            )}
                        </Motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default Cart