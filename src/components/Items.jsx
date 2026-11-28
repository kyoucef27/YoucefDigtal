import React from 'react'
import Card from './Card'
import { useSearch } from '../Hooks/SearchHooks'
import { useCart } from '../Hooks/Hooks'
const Items = ({ onAddToCart, filter, ProductNumber, onToggleCompare, isProductInCompare, products, viewMode = 'grid' }) => {
    const { data } = useCart();
    const Products = products || data;
    const filteredProducts = products || Products.filter(Product => filter === 'all' || Product.category === filter);
    const {
        searchFilter,
        filteredData,
        clearSearch
    } = useSearch();

    const gridClass = viewMode === 'grid' 
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' 
        : 'flex flex-col gap-4';

    return (
        <>
            {searchFilter ? (
                <div>
                    {filteredData.length > 0 ? (
                        <div className={gridClass}>
                            {filteredData.map(Product => (
                                <div key={Product.specid}>
                                    <Card
                                        productName={Product.name}
                                        productPrice={Product.price}
                                        ProductDisc={Product.desc || Product.description}
                                        ID={Product.specid}
                                        onAddToCart={() => onAddToCart(Product)}
                                        ProductNumber={ProductNumber}
                                        views={Product.views}
                                        imgLink={Product.pictures?.[0] || `https://res.cloudinary.com/dvdvzl5r1/image/upload/v1755538855/${Product.specid}.avif`}
                                        onToggleCompare={() => onToggleCompare && onToggleCompare(Product)}
                                        isInCompare={isProductInCompare && isProductInCompare(Product.specid)}
                                        productPlatform={Product.platform}
                                        subscriptionDuration={Product.subscriptionDuration}
                                        productCategory={Product.category}
                                        viewMode={viewMode}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-xl text-gray-500">No products found</p>
                            <button
                                className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
                                onClick={clearSearch}
                            >
                                Clear Search
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className={gridClass}>
                    {filteredProducts.map(Product => (
                        <div key={Product.specid}>
                            <Card
                                productName={Product.name}
                                productPrice={Product.price}
                                ProductDisc={Product.desc || Product.description}
                                ID={Product.specid}
                                onAddToCart={() => onAddToCart(Product)}
                                ProductNumber={ProductNumber}
                                views={Product.views}
                                imgLink={Product.pictures?.[0] || `https://res.cloudinary.com/dvdvzl5r1/image/upload/v1755538855/${Product.specid}.avif`}
                                onToggleCompare={() => onToggleCompare && onToggleCompare(Product)}
                                isInCompare={isProductInCompare && isProductInCompare(Product.id)}
                                productPlatform={Product.platform}
                                subscriptionDuration={Product.subscriptionDuration}
                                productCategory={Product.category}
                                viewMode={viewMode}
                            />
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default Items