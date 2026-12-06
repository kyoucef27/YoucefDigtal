import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../Hooks/Hooks'
import NavBar from '../components/NavBar'
import { FaStar } from 'react-icons/fa'
import { Heart, ShoppingBag, CheckCircle, Maximize2 } from 'lucide-react'
import { Link } from 'react-router-dom'
const Product = () => {
  const { id } = useParams();
  const { handleAddToCart, toggleFavorite, isProductFavorite, data, productsLoading, productsError } = useCart();
  const Products = data;
  const currentProduct = Products.find(product => product.specid == id);
  const [showFullImage, setShowFullImage] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const isFavorite = currentProduct ? isProductFavorite(currentProduct.specid) : false;

  if (!currentProduct) {
    return (
      <div className="product-detail-page min-h-screen">
        <NavBar />
        <div className="product-page-state">
          <span className="section-eyebrow">Velorian collection</span>
          <h2>{productsLoading ? 'Loading product…' : productsError ? 'The product is unavailable right now' : 'Product not found'}</h2>
          <p>{productsError || (productsLoading ? 'Just a moment while we open the product details.' : "The product you're looking for doesn't exist or has been removed.")}</p>
          {!productsLoading && <Link to="/Products" className="site-primary-button">Back to products</Link>}
        </div>
      </div>
    );
  }

  const handleAddProductToCart = () => {
    handleAddToCart(currentProduct, quantity);

    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar
          key={i}
          color={i < rating ? "#ffc107" : "#e4e5e9"}
          className="mr-1"
          size={20}
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-detail-page relative bg-white min-h-screen">
      <NavBar />

      <div className="product-detail-content max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <nav className="flex mb-8 text-sm">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="text-gray-500 hover:text-indigo-600">Home</Link>
            </li>
            <li>
              <span className="text-gray-500">/</span>
            </li>
            <li>
              <Link to="/Products" className="text-gray-500 hover:text-indigo-600">Products</Link>
            </li>
            <li>
              <span className="text-gray-500">/</span>
            </li>
            <li className="font-medium text-indigo-600">{currentProduct.name}</li>
          </ol>
        </nav>

        <div className="product-detail-layout lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
          <div className="relative">
            <div className="product-detail-image aspect-w-1 aspect-h-1 rounded-lg overflow-hidden border-2 border-indigo-100 shadow-lg">
              <img
                src={currentProduct.pictures?.[0] || '/product-placeholder.svg'}
                alt={currentProduct.name}
                className="w-full h-full object-center object-cover cursor-pointer"
                onClick={() => setShowFullImage(true)}
              />
              <button
                className="absolute top-4 right-4 bg-white/70 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                onClick={() => setShowFullImage(true)}
                aria-label="View full image"
              >
                <Maximize2 size={18} className="text-gray-800" />
              </button>
            </div>
          </div>

          <div className="product-detail-info mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded-full mb-4">
              {currentProduct.category}
            </span>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{currentProduct.name}</h1>

            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl font-bold text-indigo-600">{currentProduct.price} DA</p>

              <span className="product-detail-digital-tag">Digital product</span>
            </div>

            <div className="mt-4">
              <div className="flex items-center">
                <div className="flex items-center">
                  {renderStars(currentProduct.stars)}
                </div>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                {currentProduct.views} views • {currentProduct.sold} sold
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900">Description</h3>
              <div className="mt-2 text-base text-gray-700 space-y-6">
                <p>{currentProduct.fullDesc}</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Product Details</h3>
              <div className="space-y-2 text-sm">
                {currentProduct.platform && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Platform:</span>
                    <span className="text-gray-600">{currentProduct.platform}</span>
                  </div>
                )}
                {currentProduct.category && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Category:</span>
                    <span className="text-gray-600">{currentProduct.category}</span>
                  </div>
                )}
                {currentProduct.subscriptionDuration && currentProduct.subscriptionDuration !== 'N/A' && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Duration:</span>
                    <span className="text-gray-600">{currentProduct.subscriptionDuration}</span>
                  </div>
                )}
                {currentProduct.deliveryMethod && (
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Delivery:</span>
                    <span className="text-gray-600 capitalize">{currentProduct.deliveryMethod}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <label className="block text-sm font-medium text-gray-700" htmlFor="product-quantity">
                Quantity
              </label>
              <input
                id="product-quantity"
                type="number"
                min="1"
                max={currentProduct.stock}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                className="w-28 rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <div className="mt-4 flex space-x-3">
              <button
                onClick={handleAddProductToCart}
                disabled={!currentProduct.inStock || currentProduct.stock < quantity || currentProduct.stock < 1 || addedToCart}
                className={`
                  flex-grow py-3 px-6 flex items-center justify-center rounded-md font-medium text-white transition-colors
                  ${addedToCart
                    ? 'bg-green-600'
                    : 'bg-indigo-600 hover:bg-indigo-700'
                  } disabled:cursor-not-allowed disabled:bg-gray-400
                `}
              >
                {addedToCart ? (
                  <>
                    <CheckCircle className="mr-2" size={20} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="mr-2" size={20} />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={() => toggleFavorite(currentProduct)}
                className={`
                  p-3 rounded-md border flex items-center justify-center transition-colors
                  ${isFavorite
                    ? 'bg-red-50 border-red-200'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }
                `}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart
                  fill={isFavorite ? "#ef4444" : "none"}
                  color={isFavorite ? "#ef4444" : "#71717a"}
                  size={24}
                />
              </button>
            </div>

            <div className="mt-8 border-t border-gray-200 pt-6">
              <div className="flex items-center mb-4">
                <div className="w-5 h-5 rounded-full bg-green-500 mr-2"></div>
                <span className="text-sm text-gray-600">
                  {currentProduct.inStock && currentProduct.stock > 0
                    ? `${currentProduct.stock} in stock`
                    : 'Currently out of stock'}
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-yellow-500 mr-2"></div>
                <span className="text-sm text-gray-600">Delivery method: {currentProduct.deliveryMethod || 'email'}</span>
              </div>
            </div>

            
          </div>
        </div>
      </div>

      {showFullImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center cursor-pointer"
          onClick={() => setShowFullImage(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <img
              src={currentProduct.pictures?.[0] || '/product-placeholder.svg'}
              alt={currentProduct.name}
              className="w-full h-full object-contain"
            />
            <button
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setShowFullImage(false);
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product
