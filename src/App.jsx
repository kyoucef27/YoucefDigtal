import React, { useEffect } from 'react'
import Checkout from './Pages/Checkout'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useCart } from './Hooks/Hooks'
import Products from './Pages/Products'
import Product from './Pages/Product'
import Homepage from './Pages/Homepage'
import Favorites from './Pages/Favorites'
import Profile from './Pages/Profile'
import PaymentCheckout from './Pages/PaymentCheckout'
import OrderTracking from './Pages/OrderTracking'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import CartNotification from './components/CartNotification'
import { OPS_DASHBOARD_URL } from './lib/api'

const AdminRedirect = () => {
    useEffect(() => {
        window.location.replace(OPS_DASHBOARD_URL);
    }, []);

    return null;
};

const App = () => {
    const { cartItems, notification } = useCart();
    
    return (
        <div className="overflow-x-hidden w-full">
            
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Homepage/>} />
                    <Route path="/Products" element={<Products/>} />
                    <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
                    <Route path="/payment" element={<PaymentCheckout />} />
                    <Route path="/Product/:id" element={<Product />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/orders" element={<OrderTracking />} />
                    <Route path="/admin" element={<AdminRedirect />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Routes>
                
                <CartNotification 
                    isVisible={notification.isVisible}
                    message={notification.message}
                    product={notification.product}
                    type={notification.type}
                />
            </BrowserRouter>
            
        </div>
    )
}

export default App