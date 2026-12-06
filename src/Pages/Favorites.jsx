import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../Hooks/Hooks';
import NavBar from '../components/NavBar';

const Favorites = () => {
    const { favorites, toggleFavorite, handleAddToCart } = useCart();

    return (
        <div className="favorites-page">
            <NavBar />
            <main className="favorites-content">
                <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link><span>/</span><span>Favorites</span>
                </nav>
                <div className="favorites-heading">
                    <span className="section-eyebrow">Your personal shortlist</span>
                    <h1>Favorites</h1>
                    <p>{favorites.length} {favorites.length === 1 ? 'product saved' : 'products saved'} for later.</p>
                </div>

                {favorites.length === 0 ? (
                    <div className="favorites-empty">
                        <span className="favorites-empty__icon"><Heart size={23} /></span>
                        <h2>Your shortlist is still open</h2>
                        <p>Save products that catch your eye and they’ll be waiting here when you return.</p>
                        <Link to="/Products" className="site-primary-button">Explore the collection <ArrowRight size={16} /></Link>
                    </div>
                ) : (
                    <div className="favorites-grid">
                        {favorites.map((product) => (
                            <article key={product.specid} className="store-product-card favorite-product-card">
                                <div className="store-product-card__image-wrap">
                                    <Link to={`/Product/${product.specid}`}>
                                        <img
                                            src={product.pictures?.[0] || '/product-placeholder.svg'}
                                            alt={product.name}
                                            className="store-product-card__image"
                                            loading="lazy"
                                        />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => toggleFavorite(product)}
                                        className="favorite-remove-button"
                                        aria-label={`Remove ${product.name} from favorites`}
                                        title="Remove from favorites"
                                    ><Trash2 size={15} /></button>
                                    <span className="store-product-card__category">{product.category}</span>
                                </div>
                                <div className="store-product-card__body">
                                    <Link to={`/Product/${product.specid}`} className="favorite-product-name">{product.name}</Link>
                                    <div className="store-product-card__footer">
                                        <span className="store-product-card__price">{Number(product.price).toLocaleString()} DA</span>
                                        <Link to={`/Product/${product.specid}`} className="store-product-card__link">Details <ArrowRight size={13} /></Link>
                                    </div>
                                    <button type="button" onClick={() => handleAddToCart(product)} className="favorite-add-button">
                                        <ShoppingBag size={15} /> Add to cart
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Favorites;
