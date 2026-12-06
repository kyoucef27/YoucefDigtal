import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, LogOut, Menu, Package, Sparkles, User, X } from 'lucide-react';
import Cart from './Cart';
import Search from './Search';
import { useCart } from '../Hooks/Hooks';
import { useAuth } from '../Hooks/useAuth';
import { useSearch } from '../Hooks/SearchHooks';
import { OPS_DASHBOARD_URL } from '../lib/api';

const categories = [
    { id: 'all', label: 'All products', linkName: 'products' },
    { id: 'Streaming', label: 'Streaming services', linkName: 'streaming' },
    { id: 'Gaming', label: 'Gaming subscriptions', linkName: 'gaming' },
    { id: 'Software', label: 'Software licenses', linkName: 'software' },
    { id: 'Other', label: 'Other', linkName: 'other' },
];

const NavBar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const categoriesMenuRef = useRef(null);
    const profileMenuRef = useRef(null);
    const { favorites, handleFilter, handleClickLink } = useCart();
    const { user, logout } = useAuth();
    const { clearSearch } = useSearch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!profileOpen) return undefined;
        const closeOnOutsidePointer = (event) => {
            if (!profileMenuRef.current?.contains(event.target)) setProfileOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutsidePointer);
        return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
    }, [profileOpen]);

    useEffect(() => {
        if (!categoriesOpen) return undefined;
        const closeOnOutsidePointer = (event) => {
            if (!categoriesMenuRef.current?.contains(event.target)) setCategoriesOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutsidePointer);
        return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
    }, [categoriesOpen]);

    const handleNavigation = (filter, linkName, path) => {
        handleFilter(filter);
        handleClickLink(null, filter, linkName);
        clearSearch();
        navigate(path);
        setMobileMenuOpen(false);
        setCategoriesOpen(false);
        setProfileOpen(false);
    };

    const handleLogout = () => {
        logout();
        setProfileOpen(false);
        setMobileMenuOpen(false);
        navigate('/');
    };

    const categoryMenu = (onChoose) => categories.map((category) => (
        <button
            key={category.id}
            type="button"
            onClick={() => onChoose(category)}
        >
            {category.label}
        </button>
    ));

    return (
        <header className="site-header">
            <div className="site-header__inner">
                <Link
                    to="/"
                    onClick={() => handleNavigation('all', 'home', '/')}
                    className="site-brand"
                    aria-label="Velorian home"
                >
                    <span className="site-brand__mark"><Sparkles size={17} /></span>
                    <span>
                        <span className="site-brand__name">VELORIAN</span>
                        <span className="site-brand__caption">DIGITAL ATELIER</span>
                    </span>
                </Link>

                <nav className="site-nav hidden md:flex" aria-label="Main navigation">
                    <Link to="/Products" onClick={() => handleNavigation('all', 'products', '/Products')} className="site-nav__link">
                        Shop
                    </Link>
                    <div ref={categoriesMenuRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setCategoriesOpen((open) => !open)}
                            className="site-nav__trigger"
                            aria-expanded={categoriesOpen}
                        >
                            Categories <ChevronDown size={14} className={categoriesOpen ? 'rotate-180' : ''} />
                        </button>
                        {categoriesOpen && (
                            <div className="site-nav__dropdown">
                                {categoryMenu((category) => handleNavigation(category.id, category.linkName, '/Products'))}
                            </div>
                        )}
                    </div>
                    <Link to="/favorites" className="site-nav__link">Favorites</Link>
                </nav>

                <div className="site-actions">
                    <div className="site-header__search hidden lg:block"><Search /></div>
                    <Link to="/favorites" className="site-icon-button hidden sm:grid" aria-label={`Favorites${favorites.length ? `, ${favorites.length} items` : ''}`}>
                        <Heart size={18} />
                        {favorites.length > 0 && <span className="site-icon-button__count">{favorites.length}</span>}
                    </Link>
                    <Cart />

                    <div ref={profileMenuRef} className="site-account-wrap hidden md:block">
                        {user ? (
                            <>
                                <button type="button" onClick={() => setProfileOpen((open) => !open)} className="site-account-button" aria-expanded={profileOpen}>
                                    <span className="site-account-button__avatar"><User size={15} /></span>
                                    <span className="site-account-button__name">{user.name || 'Account'}</span>
                                    <ChevronDown size={14} />
                                </button>
                                {profileOpen && (
                                    <div className="site-account-menu">
                                        <Link to="/profile" onClick={() => setProfileOpen(false)}>My profile</Link>
                                        <Link to="/orders" onClick={() => setProfileOpen(false)}><Package size={15} /> My orders</Link>
                                        <Link to="/favorites" onClick={() => setProfileOpen(false)}><Heart size={15} /> Favorites</Link>
                                        {user.role === 'admin' && <a href={OPS_DASHBOARD_URL} onClick={() => setProfileOpen(false)}>Admin dashboard</a>}
                                        <button type="button" onClick={handleLogout}><LogOut size={15} /> Log out</button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <Link to="/login" className="site-primary-button site-login-button">
                                <User size={15} /> Sign in
                            </Link>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((open) => !open)}
                        className="site-icon-button site-menu-toggle md:hidden"
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="site-mobile-menu md:hidden">
                    <div className="site-mobile-search"><Search /></div>
                    <span className="site-mobile-menu__label">Browse</span>
                    {categoryMenu((category) => handleNavigation(category.id, category.linkName, '/Products'))}
                    <Link to="/favorites" onClick={() => setMobileMenuOpen(false)}><Heart size={15} /> Favorites</Link>
                    <span className="site-mobile-menu__label">Your account</span>
                    {user ? (
                        <>
                            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>My profile</Link>
                            <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>My orders</Link>
                            <Link to="/favorites" onClick={() => setMobileMenuOpen(false)}>Favorites</Link>
                            {user.role === 'admin' && <a href={OPS_DASHBOARD_URL} onClick={() => setMobileMenuOpen(false)}>Admin dashboard</a>}
                            <button type="button" onClick={handleLogout}><LogOut size={15} /> Log out</button>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="site-primary-button">Sign in / Create account</Link>
                    )}
                </div>
            )}
        </header>
    );
};

export default NavBar;
