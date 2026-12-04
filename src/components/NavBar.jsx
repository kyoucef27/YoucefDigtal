import React, { useState } from 'react'
import Cart from './Cart'
import Search from './Search'
import { User, Menu, X, ChevronDown, LogOut, Heart, Package } from 'lucide-react'
import { useCart } from '../Hooks/Hooks'
import { useAuth } from '../Hooks/useAuth'
import { Link, useNavigate } from 'react-router-dom'
import { useSearch } from '../Hooks/SearchHooks'
import { OPS_DASHBOARD_URL } from '../lib/api'

const NavBar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    
    const { favorites, handleFilter, handleClickLink } = useCart();
    const { user, logout } = useAuth();
    const { clearSearch } = useSearch();
    const navigate = useNavigate();
    
    const handleNavigation = (filter, linkName, path) => {
        handleFilter(filter);
        handleClickLink(null, filter, linkName);
        clearSearch();
        navigate(path);
        setMobileMenuOpen(false);
        setCategoriesOpen(false);
    };

    const handleLogout = () => {
        logout();
        setProfileOpen(false);
        setMobileMenuOpen(false);
        navigate('/');
    };
                
    return (
        <>
            <header className='bg-gradient-to-r from-purple-50 to-cyan-50 backdrop-blur-md shadow-lg px-4 md:px-6 py-3 sticky top-0 z-[100]'> 
                <div className="container mx-auto flex items-center justify-between">
                    
                    {/* Logo */}
                    <Link 
                        to="/" 
                        onClick={() => handleNavigation('all', 'home', '/')}
                        className="flex items-center gap-2 group"
                    >
                        <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                            Velorian
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-4">
                        {/* Categories Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setCategoriesOpen(!categoriesOpen)}
                                onBlur={() => setTimeout(() => setCategoriesOpen(false), 200)}
                                className="flex items-center gap-1 px-4 py-2 font-semibold text-gray-700 hover:text-purple-600 transition-colors rounded-lg hover:bg-white/50"
                            >
                                Categories
                                <ChevronDown size={16} className={`transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {categoriesOpen && (
                                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 border border-purple-100">
                                    <button
                                        onClick={() => handleNavigation('all', 'products', '/Products')}
                                        className="w-full text-left px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium"
                                    >
                                        All Products
                                    </button>
                                    <button
                                        onClick={() => handleNavigation('Streaming', 'streaming', '/Products')}
                                        className="w-full text-left px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                    >
                                        Streaming Services
                                    </button>
                                    <button
                                        onClick={() => handleNavigation('Gaming', 'gaming', '/Products')}
                                        className="w-full text-left px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                    >
                                        Gaming Subscriptions
                                    </button>
                                    <button
                                        onClick={() => handleNavigation('Software', 'software', '/Products')}
                                        className="w-full text-left px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                    >
                                        Software Licenses
                                    </button>
                                    <button
                                        onClick={() => handleNavigation('Other', 'other', '/Products')}
                                        className="w-full text-left px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                    >
                                        Other
                                    </button>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 md:gap-3">
                        {/* Search - Desktop */}
                        <div className="hidden md:block">
                            <Search />
                        </div>

                        {/* Favorites - Desktop Only */}
                        <Link 
                            to="/favorites" 
                            className="hidden md:flex relative p-2 hover:bg-white/60 rounded-full transition-all"
                        >
                            <Heart 
                                size={22} 
                                className={favorites.length > 0 ? "text-purple-600 fill-purple-600" : "text-gray-500"}
                            />
                            {favorites.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                    {favorites.length}
                                </span>
                            )}
                        </Link>

                        {/* Cart */}
                        <Cart />

                        {/* Profile/Auth - Desktop */}
                        <div className="hidden md:block relative">
                            {user ? (
                                <>
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        onBlur={() => setTimeout(() => setProfileOpen(false), 200)}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-full hover:shadow-lg transition-all"
                                    >
                                        <User size={18} />
                                        <span className="font-medium text-sm">{user.name || 'Account'}</span>
                                        <ChevronDown size={16} className={`transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {profileOpen && (
                                        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 border border-purple-100">
                                            <Link
                                                to="/profile"
                                                onClick={() => setProfileOpen(false)}
                                                className="block px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium"
                                            >
                                                My Profile
                                            </Link>
                                            <Link
                                                to="/orders"
                                                onClick={() => setProfileOpen(false)}
                                                className="block px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                            >
                                                My Orders
                                            </Link>
                                            <Link
                                                to="/favorites"
                                                onClick={() => setProfileOpen(false)}
                                                className="block px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                                            >
                                                Favorites
                                            </Link>
                                            {user.role === 'admin' && (
                                                <a
                                                    href={OPS_DASHBOARD_URL}
                                                    onClick={() => setProfileOpen(false)}
                                                    className="block px-4 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors border-t border-purple-100"
                                                >
                                                    Admin Dashboard
                                                </a>
                                            )}
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2.5 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2 border-t border-purple-100"
                                            >
                                                <LogOut size={16} />
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-full hover:shadow-lg transition-all font-medium text-sm"
                                >
                                    <User size={18} />
                                    Login
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden lg:hidden p-2 hover:bg-white/60 rounded-full transition-colors"
                            aria-label="Menu"
                        >
                            {mobileMenuOpen ? <X size={24} className="text-purple-600" /> : <Menu size={24} className="text-purple-600" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-purple-200 mt-3 pt-3 space-y-2 bg-white/80 backdrop-blur-sm rounded-lg p-4">
                        {/* Categories */}
                        <div className="space-y-1">
                            <p className="px-2 text-xs font-bold text-purple-600 uppercase tracking-wider">Categories</p>
                            <button
                                onClick={() => handleNavigation('all', 'products', '/Products')}
                                className="w-full text-left px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium rounded-lg"
                            >
                                All Products
                            </button>
                            <button
                                onClick={() => handleNavigation('Streaming', 'streaming', '/Products')}
                                className="w-full text-left px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                            >
                                Streaming Services
                            </button>
                            <button
                                onClick={() => handleNavigation('Gaming', 'gaming', '/Products')}
                                className="w-full text-left px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                            >
                                Gaming Subscriptions
                            </button>
                            <button
                                onClick={() => handleNavigation('Software', 'software', '/Products')}
                                className="w-full text-left px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                            >
                                Software Licenses
                            </button>
                            <button
                                onClick={() => handleNavigation('Other', 'other', '/Products')}
                                className="w-full text-left px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                            >
                                Other
                            </button>
                        </div>

                        {/* User Menu */}
                        <div className="space-y-1 border-t border-purple-200 pt-3">
                            <p className="px-2 text-xs font-bold text-purple-600 uppercase tracking-wider">Account</p>
                            {user ? (
                                <>
                                    <Link
                                        to="/profile"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium rounded-lg"
                                    >
                                        My Profile
                                    </Link>
                                    <Link
                                        to="/orders"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                                    >
                                        My Orders
                                    </Link>
                                    <Link
                                        to="/favorites"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                                    >
                                        Favorites
                                    </Link>
                                    {user.role === 'admin' && (
                                        <a
                                            href={OPS_DASHBOARD_URL}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block px-3 py-2.5 hover:bg-purple-50 hover:text-purple-600 transition-colors rounded-lg"
                                        >
                                            Admin Dashboard
                                        </a>
                                    )}
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-3 py-2.5 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2 rounded-lg"
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-4 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg text-center font-medium hover:shadow-lg transition-all"
                                >
                                    Login / Sign Up
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </header>

        </>
    )
}

export default NavBar