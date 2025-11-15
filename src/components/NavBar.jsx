import React from 'react'
import Cart from './Cart'
import Search from './Search'
import NavItems from './NavItems'
import { Heart } from 'lucide-react'
import { useCart } from '../Hooks/Hooks'
import { Link } from 'react-router-dom'

const NavBar = () => {
    const { favorites } = useCart();
                
    return (
        <div className='bg-white/95 backdrop-blur-md shadow-lg border-b border-purple-100 px-6 py-4 sticky top-0 z-[100]'> 
            <div className="container mx-auto flex items-center justify-between">
                
                    <NavItems/>
                <div className="flex items-center space-x-6"> 
                    <Search/>
                    <Link to="/favorites" className="relative hover:scale-110 transition-transform">
                        <Heart 
                            size={24} 
                            className={favorites.length > 0 ? "text-purple-600" : "text-gray-400"}
                        />
                        {favorites.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-lg">
                                {favorites.length}
                            </span>
                        )}
                    </Link>
                    <Cart/>
                </div>
            </div>
        </div>
    )
}

export default NavBar