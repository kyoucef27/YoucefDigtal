import React, { useState, useEffect } from 'react';
import { useCart } from '../Hooks/Hooks';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useSearch } from '../Hooks/SearchHooks';
import { Menu, X } from 'lucide-react';

const NavItems = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { handleFilter, handleClickLink, activeLink } = useCart();
    const { clearSearch } = useSearch();
    const navigate = useNavigate();
    const location = useLocation();
    
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);
    
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);
    
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    
    const handleNavigation = (filter, linkName, path) => (e) => {
        e.preventDefault();
        handleFilter(filter);
        handleClickLink(e, filter, linkName);
        clearSearch();
        navigate(path);
        setIsMenuOpen(false);
    };

    return (
        <>
            <div className="md:hidden relative">
                <button
                    onClick={toggleMenu}
                    className="flex items-center p-2 text-gray-700 hover:text-indigo-600 transition-colors"
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? (
                        <X size={24} />
                    ) : (
                        <Menu size={24} />
                    )}
                </button>
            </div>

            {isMenuOpen && (
                <div 
                    className="md:hidden fixed inset-0"
                    onClick={toggleMenu}
                >
                    <div 
                        className="absolute top-16 left-4 right-4 bg-white rounded-lg shadow-xl py-3 px-4 max-h-[80vh] overflow-y-auto transition-all duration-300 ease-in-out transform"
                        onClick={e => e.stopPropagation()}
                    >
                        <nav className="flex flex-col space-y-2">
                            <Link
                                to="/"
                                onClick={handleNavigation('all', 'home', '/')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'home' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                Home
                            </Link>
                            <Link
                                to="/Products"
                                onClick={handleNavigation('all', 'products', '/Products')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'products' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                All Products
                            </Link>
                            <Link
                                to="/Products"
                                onClick={handleNavigation('Streaming', 'streaming', '/Products')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'streaming' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                Streaming
                            </Link>
                            <Link
                                to="/Products"
                                onClick={handleNavigation('Gaming', 'gaming', '/Products')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'gaming' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                Gaming
                            </Link>
                            <Link
                                to="/Products"
                                onClick={handleNavigation('Software', 'software', '/Products')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'software' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                Software
                            </Link>
                            <Link
                                to="/Products"
                                onClick={handleNavigation('Other', 'other', '/Products')}
                                className={`py-3 px-4 font-medium rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${activeLink === 'other' ? 'bg-indigo-50 text-indigo-600' : ''}`}
                            >
                                Other
                            </Link>
                        </nav>
                    </div>
                </div>
            )}

            {/* Desktop menu */}
            <div className="hidden md:flex space-x-6">
                <Link
                    to="/"
                    onClick={handleNavigation('all', 'home', '/')}
                    className={`font-medium hover:text-indigo-600 transition-colors ${activeLink === 'home' ? 'underline text-indigo-600' : ''}`}
                >
                    Home
                </Link>
                <Link
                    to="/Products"
                    onClick={handleNavigation('all', 'products', '/Products')}
                    className={`font-semibold hover:text-purple-600 transition-colors ${activeLink === 'products' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-700'}`}
                >
                    All Products
                </Link>
                <Link
                    to="/Products"
                    onClick={handleNavigation('Streaming', 'streaming', '/Products')}
                    className={`font-semibold hover:text-purple-600 transition-colors ${activeLink === 'streaming' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-700'}`}
                >
                    Streaming
                </Link>
                <Link
                    to="/Products"
                    onClick={handleNavigation('Gaming', 'gaming', '/Products')}
                    className={`font-semibold hover:text-purple-600 transition-colors ${activeLink === 'gaming' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-700'}`}
                >
                    Gaming
                </Link>
                <Link
                    to="/Products"
                    onClick={handleNavigation('Software', 'software', '/Products')}
                    className={`font-semibold hover:text-purple-600 transition-colors ${activeLink === 'software' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-700'}`}
                >
                    Software
                </Link>
                <Link
                    to="/Products"
                    onClick={handleNavigation('Other', 'other', '/Products')}
                    className={`font-semibold hover:text-purple-600 transition-colors ${activeLink === 'other' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-700'}`}
                >
                    Other
                </Link>
            </div>
        </>
    );
};

export default NavItems;