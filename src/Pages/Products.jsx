import React, { useState } from 'react'
import Items from '../components/Items'
import NavBar from '../components/NavBar'
import { useCart } from '../Hooks/Hooks'

const Products = () => {
  const {
    ProductNumber,
    handleAddToCart,
    currentFilter,
    data
  } = useCart();
  const productsData = data
  
  return (          
    <div>
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">Digital Products</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-600 bg-purple-50 px-4 py-2 rounded-full">
              {productsData.filter(product => currentFilter === 'all' || product.category === currentFilter).length} products
            </span>
          </div>
        </div>        <Items 
          onAddToCart={handleAddToCart} 
          filter={currentFilter} 
          ProductNumber={ProductNumber}
        />
      </div>
      
    
    </div>
  )
}

export default Products