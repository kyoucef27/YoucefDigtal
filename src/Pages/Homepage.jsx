import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { ArrowDown, ArrowRight, BadgeCheck, Boxes, Clapperboard, Gamepad2, Heart, Layers3, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useCart } from '../Hooks/Hooks';
import { useSearch } from '../Hooks/SearchHooks';

const categoryCards = [
    { id: 'Streaming', name: 'Streaming', detail: 'Entertainment and memberships', icon: <Clapperboard size={18} /> },
    { id: 'Gaming', name: 'Gaming', detail: 'Play, compete and collect', icon: <Gamepad2 size={18} /> },
    { id: 'Software', name: 'Software', detail: 'Tools for work and creativity', icon: <Layers3 size={18} /> },
    { id: 'all', name: 'View all products', detail: 'Browse the full collection', icon: <Boxes size={18} /> },
];

const Homepage = () => {
    const { data = [], productsLoading, productsError, handleFilter } = useCart();
    const { clearSearch } = useSearch();
    const featuredProducts = useMemo(
        () => [...data].sort((a, b) => (b.stars || 0) - (a.stars || 0)).slice(0, 4),
        [data]
    );
    const spotlight = featuredProducts[0];
    const showProducts = (filter = 'all') => {
        handleFilter(filter);
        clearSearch();
    };

    return (
        <div className="min-h-screen overflow-x-hidden bg-gray-50">
            <NavBar />

            <main>
                <section className="home-hero">
                    <div className="home-hero__inner">
                        <div>
                            <span className="home-hero__eyebrow">Your digital destination</span>
                            <h1 className="home-hero__title">
                                Premium access.<br />
                                <em>Beautifully simple.</em>
                            </h1>
                            <p className="home-hero__copy">
                                Discover digital products for the things you love: streaming, gaming and the tools that help you create.
                            </p>
                            <div className="home-hero__actions">
                                <Link to="/Products" onClick={() => showProducts('all')} className="site-primary-button">
                                    Browse the collection <ArrowRight size={17} />
                                </Link>
                                <Link to="/favorites" className="site-secondary-button">
                                    <Heart size={16} /> Your favorites
                                </Link>
                            </div>
                            <div className="home-hero__notes">
                                <span><BadgeCheck size={15} /> Carefully selected products</span>
                                <span><ShieldCheck size={15} /> Secure account access</span>
                            </div>
                        </div>

                        {spotlight ? (
                            <Link className="home-feature" to={`/Product/${spotlight.specid}`}>
                                <span className="home-feature__seal"><Sparkles size={13} /> Featured in the collection</span>
                                <img
                                    className="home-feature__image"
                                    src={spotlight.pictures?.[0] || '/product-placeholder.svg'}
                                    alt={spotlight.name}
                                />
                                <div className="home-feature__body">
                                    <div>
                                        <span className="home-feature__label">{spotlight.category || 'Digital product'}</span>
                                        <h2 className="home-feature__name">{spotlight.name}</h2>
                                    </div>
                                    <span className="home-feature__price">{Number(spotlight.price).toLocaleString()} DA</span>
                                </div>
                            </Link>
                        ) : (
                            <div className="home-feature home-feature--empty">
                                <span className="home-feature__seal"><Sparkles size={13} /> Velorian collection</span>
                                <div className="home-feature__empty-mark"><Boxes size={42} /></div>
                                <p>{productsLoading ? 'Preparing the collection…' : 'Your next favorite is waiting.'}</p>
                            </div>
                        )}
                    </div>
                    <a className="home-scroll-cue" href="#discover" aria-label="Scroll to discover">
                        <span>Explore the collection</span><ArrowDown size={15} />
                    </a>
                </section>

                <section className="store-section" id="discover">
                    <div className="store-section__heading">
                        <div>
                            <span className="section-eyebrow">Find your next favorite</span>
                            <h2>Shop by category</h2>
                        </div>
                        <p>Explore the collection by the things you watch, play and create with.</p>
                    </div>
                    <div className="store-category-grid">
                        {categoryCards.map(({ id, name, detail, icon }) => {
                            const count = id === 'all'
                                ? data.length
                                : data.filter((product) => product.category === id).length;
                            return (
                                <Link
                                    key={id}
                                    to="/Products"
                                    onClick={() => showProducts(id)}
                                    className="store-category-card"
                                >
                                    <span className="store-category-card__icon">{icon}</span>
                                    <span>
                                        <span className="store-category-card__title">{name}</span>
                                        <span className="store-category-card__detail">{detail}</span>
                                    </span>
                                    <span className="store-category-card__count">{count} {count === 1 ? 'product' : 'products'} <ArrowRight size={13} /></span>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                <section className="store-section store-section--bordered">
                    <div className="store-section__heading">
                        <div>
                            <span className="section-eyebrow">A closer look</span>
                            <h2>Featured products</h2>
                        </div>
                        <Link to="/Products" onClick={() => showProducts('all')} className="text-sm font-semibold text-gray-600 hover:text-white">
                            View all products <ArrowRight className="ml-1 inline" size={15} />
                        </Link>
                    </div>

                    {productsError ? (
                        <div className="store-empty-state" role="status">The collection is temporarily unavailable. Please try again in a moment.</div>
                    ) : productsLoading ? (
                        <div className="store-empty-state" role="status">Loading the collection…</div>
                    ) : featuredProducts.length > 0 ? (
                        <div className="store-product-grid">
                            {featuredProducts.map((product) => (
                                <Link key={product.specid} to={`/Product/${product.specid}`} className="store-product-card">
                                    <div className="store-product-card__image-wrap">
                                        <img
                                            className="store-product-card__image"
                                            src={product.pictures?.[0] || '/product-placeholder.svg'}
                                            alt={product.name}
                                            loading="lazy"
                                        />
                                        <span className="store-product-card__category">{product.category}</span>
                                    </div>
                                    <div className="store-product-card__body">
                                        <h3 className="store-product-card__name">{product.name}</h3>
                                        <div className="store-product-card__footer">
                                            <span className="store-product-card__price">{Number(product.price).toLocaleString()} DA</span>
                                            <span className="store-product-card__link">Discover <ArrowRight size={13} /></span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="store-empty-state">New products will appear here when they are added to the collection.</div>
                    )}
                </section>

                <section className="store-section store-section--bordered">
                    <div className="store-section__heading">
                        <div>
                            <span className="section-eyebrow">The Velorian experience</span>
                            <h2>Made for your digital life</h2>
                        </div>
                    </div>
                    <div className="store-benefits">
                        <article className="store-benefit">
                            <Zap size={19} />
                            <h3>Easy to explore</h3>
                            <p>Find streaming, gaming and software products in one straightforward catalogue.</p>
                        </article>
                        <article className="store-benefit">
                            <Heart size={19} />
                            <h3>Keep what you love close</h3>
                            <p>Save favorites and return to the products you want to compare later.</p>
                        </article>
                        <article className="store-benefit">
                            <ShieldCheck size={19} />
                            <h3>Your account, in one place</h3>
                            <p>Manage your profile, saved items and order history from your account.</p>
                        </article>
                    </div>
                </section>

                <section className="home-last-call">
                    <span className="section-eyebrow">The collection is yours to explore</span>
                    <h2>A little more digital.<br /><em>A lot more Velorian.</em></h2>
                    <Link to="/Products" onClick={() => showProducts('all')} className="site-primary-button">
                        Explore all products <ArrowRight size={17} />
                    </Link>
                </section>
            </main>

            <footer className="store-footer">
                <div className="store-footer__inner">
                    <Link to="/" className="site-brand">
                        <span className="site-brand__mark"><Sparkles size={17} /></span>
                        <span><span className="site-brand__name">VELORIAN</span><span className="site-brand__caption">DIGITAL ATELIER</span></span>
                    </Link>
                    <span>Thoughtful access to the digital things you enjoy.</span>
                    <nav className="store-footer__links" aria-label="Footer">
                        <Link to="/Products">Products</Link>
                        <Link to="/favorites">Favorites</Link>
                        <Link to="/orders">Orders</Link>
                    </nav>
                </div>
            </footer>
        </div>
    );
};

export default Homepage;
