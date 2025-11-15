import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { ArrowRight, ShoppingBag, ArrowDownCircle, Zap, Shield, CheckCircle } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

import { useCart } from '../Hooks/Hooks';

const Homepage = () => {
    const [loaded, setLoaded] = useState(false);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const { data } = useCart();
    const Products = data;
    
    useEffect(() => {
        setLoaded(true);

        const featured = [...Products]
            .sort((a, b) => b.stars - a.stars)
            .slice(0, 5);
        setFeaturedProducts(featured);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        return () => {
            document.querySelectorAll('.reveal').forEach(el => observer.unobserve(el));
        };
    }, [Products]);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { duration: 0.6 } }
    };

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden bg-gray-50">
            <NavBar />

            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-purple-900 via-indigo-900 to-cyan-900 overflow-hidden min-h-[90vh] flex items-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-10 z-[1]"></div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ delay: 0.5, duration: 1.5 }}
                    className="absolute inset-0 z-[2]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3), transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.3), transparent 50%), radial-gradient(circle at 40% 80%, rgba(168, 85, 247, 0.4), transparent 50%)'
                    }}
                ></motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-[3]"></div>

                <div className="container mx-auto px-4 relative z-[5]">
                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                            className="mb-8 mx-auto"
                        >
                            <div className="inline-flex items-center justify-center p-5 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl shadow-2xl">
                                <ShoppingBag size={56} className="text-white" />
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-6xl md:text-8xl font-extrabold mb-6 text-white leading-tight"
                        >
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-cyan-300 to-blue-300 drop-shadow-lg">
                                DigitalVault
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="text-xl md:text-3xl text-cyan-100 mb-4 max-w-3xl mx-auto font-semibold"
                        >
                            Your Premium Digital Marketplace
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                            className="text-lg md:text-xl text-purple-200 mb-10 max-w-2xl mx-auto"
                        >
                            Instant access to streaming accounts, gaming subscriptions, and premium software licenses
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row justify-center gap-5"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                        >
                            <motion.div variants={itemVariants}>
                                <Link
                                    to="/Products"
                                    className="px-10 py-5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 hover:from-purple-600 hover:to-cyan-600"
                                >
                                    Browse Products
                                    <ArrowRight size={20} />
                                </Link>
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <Link
                                    to="/favorites"
                                    className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold border-2 border-white/30 flex items-center justify-center shadow-xl hover:bg-white/20 transition-all transform hover:scale-105"
                                >
                                    View Favorites
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center text-white z-[5]"
                >
                    <p className="mb-2 text-sm font-medium text-cyan-200">Explore More</p>
                    <ArrowDownCircle className="animate-bounce mx-auto text-cyan-300" size={32} />
                </motion.div>
            </div>

            {/* Featured Products Section */}
            <div className="bg-gradient-to-b from-gray-50 via-white to-purple-50 py-20 overflow-x-hidden">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
                            Top Digital Products
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Most popular accounts and subscriptions trusted by thousands
                        </p>
                    </motion.div>

                    <Swiper
                        modules={[Autoplay, Pagination, EffectFade]}
                        spaceBetween={20}
                        slidesPerView={1}
                        pagination={{ clickable: true }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false
                        }}
                        breakpoints={{
                            480: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 }
                        }}
                        className="featured-products-swiper pb-12"
                    >
                        {featuredProducts.map((product) => (
                            <SwiperSlide key={product.specid} className="h-auto">
                                <motion.div
                                    whileHover={{ y: -10, scale: 1.03 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-purple-200 h-full border border-purple-100"
                                >
                                    <Link to={`/Product/${product.specid}`} className="block relative">
                                        <div className="aspect-square overflow-hidden bg-gradient-to-br from-purple-100 to-cyan-100">
                                            <img
                                                src={`https://res.cloudinary.com/dvdvzl5r1/image/upload/v1755538855/${product.specid}.avif`}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                            />
                                        </div>
                                        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-bold px-3 py-2 m-3 rounded-full shadow-lg">
                                            ⭐ TOP RATED
                                        </div>
                                    </Link>
                                    <div className="p-5">
                                        <h3 className="font-bold text-gray-800 mb-2 truncate">{product.name}</h3>
                                        <p className="text-purple-600 font-bold text-lg">{product.price} DA</p>
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-gradient-to-b from-purple-50 to-white py-24 px-4 overflow-x-hidden">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 reveal transform translate-y-10 opacity-0 transition-all duration-1000 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
                        Why Choose DigitalVault?
                    </h2>
                    <p className="text-center text-gray-600 text-lg mb-16">The best platform for all your digital needs</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Instant Delivery",
                                description: "Get your accounts and licenses delivered to your email instantly after purchase.",
                                icon: <Zap size={40} />,
                                gradient: "from-yellow-400 to-orange-500"
                            },
                            {
                                title: "Verified Products",
                                description: "All accounts are tested and verified to ensure 100% functionality and quality.",
                                icon: <CheckCircle size={40} />,
                                gradient: "from-green-400 to-emerald-500"
                            },
                            {
                                title: "Secure Payments",
                                description: "Your transactions are protected with bank-level encryption and security.",
                                icon: <Shield size={40} />,
                                gradient: "from-blue-400 to-indigo-500"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                className="bg-white p-10 rounded-2xl shadow-xl text-center reveal transform translate-y-10 opacity-0 transition-all duration-1000 border border-purple-100"
                                style={{ transitionDelay: `${0.2 * index}s` }}
                                whileHover={{
                                    y: -15,
                                    boxShadow: "0 25px 50px -12px rgba(147, 51, 234, 0.25)"
                                }}
                            >
                                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white shadow-lg`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                                <p className="text-gray-600 text-base leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white py-20 px-4 overflow-x-hidden relative">
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="container mx-auto relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '5K+', label: 'Satisfied Customers', icon: '👥' },
                            { value: '200+', label: 'Digital Products', icon: '📦' },
                            { value: '50+', label: 'Premium Platforms', icon: '⭐' },
                            { value: '99%', label: 'Success Rate', icon: '✓' },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                viewport={{ once: true }}
                                className="p-6 backdrop-blur-sm bg-white/10 rounded-2xl"
                            >
                                <div className="text-4xl mb-3">{stat.icon}</div>
                                <div className="text-4xl md:text-6xl font-bold mb-2">{stat.value}</div>
                                <p className="text-purple-100 font-medium">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Final CTA Section */}
            <div className="bg-gradient-to-b from-white to-purple-50 text-gray-900 py-24 px-4 overflow-x-hidden reveal transform translate-y-10 opacity-0 transition-all duration-1000">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
                        Start Your Digital Journey Today
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
                        Join thousands of satisfied customers who trust DigitalVault for their premium digital products. Get instant access to the best streaming services, gaming subscriptions, and software licenses.
                    </p>
                    <Link
                        to="/Products"
                        className="px-12 py-5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-cyan-700 transition-all shadow-2xl hover:shadow-purple-500/50 inline-flex items-center gap-3 transform hover:scale-105"
                    >
                        Explore All Products
                        <ArrowRight size={24} />
                    </Link>
                </div>
            </div>

            <style jsx>{`
                .reveal {
                    transition: all 1s cubic-bezier(0.5, 0, 0, 1);
                }
                .reveal.show {
                    transform: translateY(0);
                    opacity: 1;
                }
                .bg-grid-pattern {
                    background-image: linear-gradient(to right, rgba(255,255,255,.1) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,.1) 1px, transparent 1px);
                    background-size: 20px 20px;
                }
            `}</style>
        </div>
    )
}

export default Homepage
