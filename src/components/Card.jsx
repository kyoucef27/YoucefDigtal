import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../Hooks/Hooks';
import { Heart, ShoppingBag, Eye, TrendingUp } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

const Card = ({ 
    productName, 
    productPrice, 
    ProductDisc, 
    ID, 
    onAddToCart, 
    imgLink, 
    views, 
    productPlatform,
    subscriptionDuration,
    product: productRecord,
    stock,
    inStock = true,
    viewMode = 'grid'
}) => {
    const navigate = useNavigate();
    const { toggleFavorite, isProductFavorite, data } = useCart();
    const product = productRecord || { specid: ID, name: productName, price: productPrice, desc: ProductDisc };
    const isFavorite = isProductFavorite(ID);
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const updateViews = (id) => {
        const currentViews = parseInt(localStorage.getItem(`product_${id}_views`)) || views;
        const newViews = currentViews + 1;
        localStorage.setItem(`product_${id}_views`, newViews);
        console.log(`Views updated for product ${id}: ${newViews}`);
        const productIndex = data.findIndex(product => product.id === id);
        
        if (productIndex !== -1) {
            data[productIndex].views = newViews;
        }
    }
    const goToProduct = () => {
        navigate(`/Product/${ID}`);
    }

    const checkLess10 = (views) => {
        if (views < 10) {
            return true;
        }
        else {
            return false;
        }
    }

    const handleClick = (ID) => {
        goToProduct();
        updateViews(ID)
    }

    // List view layout
    if (viewMode === 'list') {
        return (
            <Motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
                className="product-card-premium bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex h-32"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Image */}
                <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden">
                    <div 
                        onClick={() => handleClick(ID)}
                        className="cursor-pointer w-full h-full"
                    >
                        <div className={`absolute inset-0 bg-gray-200 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}></div>
                        <img
                            className="w-full h-full object-cover"
                            src={imgLink || '/product-placeholder.svg'}
                            alt={productName}
                            onLoad={() => setImageLoaded(true)}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/product-placeholder.svg';
                            }}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 flex items-center justify-between">
                    <div onClick={() => handleClick(ID)} className="cursor-pointer flex-1">
                        <h3 className="text-base font-bold text-gray-800 mb-1">{productName}</h3>
                        <p className="text-gray-500 text-sm line-clamp-1 mb-2">{ProductDisc}</p>
                        <div className="flex items-center gap-2">
                            {productPlatform && (
                                <span className="bg-blue-100 text-blue-600 px-2 py-1 text-xs font-medium rounded">
                                    {productPlatform}
                                </span>
                            )}
                            {subscriptionDuration && subscriptionDuration !== 'N/A' && (
                                <span className="bg-purple-100 text-purple-600 px-2 py-1 text-xs font-medium rounded">
                                    {subscriptionDuration}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Price and Actions */}
                    <div className="flex items-center gap-4 ml-4">
                        <div className="text-right">
                            <div className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-600 text-xl whitespace-nowrap">
                                {productPrice} DA
                            </div>
                            <p className="text-xs text-gray-500">
                                {Number.isInteger(stock) && stock > 0 ? `${stock} available` : 'Out of stock'}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(product);
                                }}
                                className="p-2 hover:bg-gray-100 rounded-full transition-all"
                            >
                                <Heart
                                    fill={isFavorite ? "#ef4444" : "none"}
                                    color={isFavorite ? "#ef4444" : "#71717a"}
                                    size={18}
                                />
                            </button>

                            <input
                                aria-label={`Quantity for ${productName}`}
                                type="number"
                                min="1"
                                max={stock}
                                value={quantity}
                                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                                className="w-16 rounded border border-gray-300 px-2 py-2 text-sm"
                            />
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAddToCart(quantity);
                                }}
                                disabled={!inStock || stock === 0}
                                className="rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 px-4 py-2 text-sm font-bold text-white shadow-md hover:from-purple-700 hover:to-cyan-700 transition-all flex items-center disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <ShoppingBag size={16} className="mr-2" />
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>
            </Motion.div>
        );
    }

    // Grid view layout (default)
    return (
        <Motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="product-card-premium bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <div 
                    onClick={() => handleClick(ID)}
                    className="cursor-pointer w-full h-full"
                >
                    <div className={`absolute inset-0 bg-gray-200 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}></div>
                    <img
                        className="w-full h-full object-cover transition-transform duration-700 ease-out"
                        src={imgLink || '/product-placeholder.svg'}
                        alt={productName}
                        style={{ transform: isHovered ? 'scale(1.08)' : 'scale(1)' }}
                        onLoad={() => setImageLoaded(true)}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/product-placeholder.svg';
                        }}
                    />
                </div>

                <div 
                    className={`absolute inset-0 bg-black/5 flex items-center justify-center ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                    } transition-opacity duration-300 pointer-events-none`}
                >
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent h-20"></div>
                </div>

                <div className="absolute top-0 left-0 p-2 flex flex-col gap-2">
                    {checkLess10(views) && (
                        <div className="bg-red-500 text-white px-3 py-1 text-xs font-medium rounded-full shadow-md flex items-center">
                            <TrendingUp size={14} className="mr-1" />
                            New Arrival
                        </div>
                    )}
                    {subscriptionDuration && subscriptionDuration !== 'N/A' && (
                        <div className="bg-purple-500 text-white px-3 py-1 text-xs font-medium rounded-full shadow-md">
                            {subscriptionDuration}
                        </div>
                    )}
                    {productPlatform && (
                        <div className="bg-blue-500 text-white px-3 py-1 text-xs font-medium rounded-full shadow-md">
                            {productPlatform}
                        </div>
                    )}
                </div>

                <div className="absolute top-2 right-2 flex flex-col gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(product);
                        }}
                        className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-all z-10"
                    >
                        <Heart
                            fill={isFavorite ? "#ef4444" : "none"}
                            color={isFavorite ? "#ef4444" : "#71717a"}
                            size={18}
                        />
                    </button>
                    
                    
                </div>

                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white px-2 py-1 text-xs rounded-full shadow-md flex items-center">
                    <Eye size={14} className="mr-1" />
                    {views}
                </div>
            </div>

            <div className="p-4">
                <div onClick={() => handleClick(ID)} className="cursor-pointer">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 truncate">{productName}</h3>
                    <p className="text-gray-500 text-sm mb-2 line-clamp-2">{ProductDisc}</p>
                    <div className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-600 mb-3 text-lg">{productPrice} DA</div>
                    <p className="mb-3 text-xs text-gray-500">
                        {Number.isInteger(stock) && stock > 0 ? `${stock} available` : 'Out of stock'}
                    </p>
                </div>

                <div className="flex gap-2">
                    <input
                        aria-label={`Quantity for ${productName}`}
                        type="number"
                        min="1"
                        max={stock}
                        value={quantity}
                        onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                        className="w-20 rounded-lg border border-gray-300 px-2 text-center text-sm"
                    />
                    <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(quantity);
                    }}
                    disabled={!inStock || stock === 0}
                    className="flex-1 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 px-3 py-2.5 text-sm font-bold text-white shadow-lg hover:from-purple-700 hover:to-cyan-700 transition-all flex items-center justify-center transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ShoppingBag size={16} className="mr-2" />
                        {inStock && stock !== 0 ? 'Add to cart' : 'Out of stock'}
                    </button>
                </div>
            </div>
        </Motion.div>
    );
}

export default Card;
