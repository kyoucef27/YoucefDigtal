import { useState, useEffect } from 'react';
import { API_URL, normalizeProduct } from '../lib/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/api/products`);
      
      if (response.ok) {
        const data = await response.json();
        const normalized = (data.products || []).map(normalizeProduct);
        setProducts(normalized);
        setCategories(data.categories || [...new Set(normalized.map((p) => p.category).filter(Boolean))]);
      } else {
        throw new Error('Failed to fetch products');
      }
    } catch (error) {
      // Mock products for demo
      const mockProducts = [
        {
          id: 1,
          name: 'Netflix Premium Account',
          category: 'Streaming',
          price: 15.99,
          description: 'Premium Netflix account with 4K Ultra HD streaming and unlimited movies & TV shows',
          platform: 'Netflix',
          deliveryMethod: 'email',
          stock: 25,
          image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
          features: ['4K Ultra HD', '4 Screens at Once', 'Download on 6 Devices', 'Unlimited Content'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 2,
          name: 'PlayStation Plus Premium',
          category: 'Gaming',
          price: 17.99,
          description: 'Get access to online multiplayer, monthly games, and 700+ PS4 and PS5 games',
          platform: 'PlayStation',
          deliveryMethod: 'code',
          stock: 15,
          image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop',
          features: ['Online Multiplayer', '3 Free Games Monthly', 'Game Catalog Access', 'Classic Games'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 3,
          name: 'Spotify Premium Family',
          category: 'Streaming',
          price: 16.99,
          description: 'Ad-free music streaming for up to 6 family members with offline downloads',
          platform: 'Spotify',
          deliveryMethod: 'email',
          stock: 30,
          image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&h=300&fit=crop',
          features: ['Ad-free Music', 'Offline Downloads', 'Up to 6 Accounts', 'High Quality Audio'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 4,
          name: 'Disney+ Premium',
          category: 'Streaming',
          price: 13.99,
          description: 'Stream Disney, Pixar, Marvel, Star Wars, and National Geographic content',
          platform: 'Disney+',
          deliveryMethod: 'email',
          stock: 20,
          image: 'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?w=400&h=300&fit=crop',
          features: ['4K UHD', '4 Concurrent Streams', 'Download Content', 'Marvel & Star Wars'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 5,
          name: 'Xbox Game Pass Ultimate',
          category: 'Gaming',
          price: 16.99,
          description: 'Play over 100 games on console, PC, and cloud with Xbox Live Gold included',
          platform: 'Xbox',
          deliveryMethod: 'code',
          stock: 18,
          image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=300&fit=crop',
          features: ['100+ Games', 'Cloud Gaming', 'EA Play Included', 'Online Multiplayer'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 6,
          name: 'Adobe Creative Cloud',
          category: 'Software',
          price: 54.99,
          description: 'Complete access to Adobe creative apps including Photoshop, Illustrator, and more',
          platform: 'Adobe',
          deliveryMethod: 'email',
          stock: 10,
          image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop',
          features: ['20+ Creative Apps', '100GB Cloud Storage', 'Adobe Fonts', 'Portfolio Website'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 7,
          name: 'YouTube Premium Family',
          category: 'Streaming',
          price: 22.99,
          description: 'Ad-free videos, background play, and YouTube Music Premium for up to 5 members',
          platform: 'YouTube',
          deliveryMethod: 'email',
          stock: 35,
          image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=300&fit=crop',
          features: ['Ad-free Videos', 'Background Play', 'YouTube Music', 'Download Videos'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 8,
          name: 'Microsoft 365 Family',
          category: 'Software',
          price: 9.99,
          description: 'Premium Office apps, 1TB OneDrive storage per person, for up to 6 people',
          platform: 'Microsoft',
          deliveryMethod: 'code',
          stock: 22,
          image: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=400&h=300&fit=crop',
          features: ['Word, Excel, PowerPoint', '1TB Storage Each', 'Advanced Security', 'Premium Support'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 9,
          name: 'Apple Music Family',
          category: 'Streaming',
          price: 16.99,
          description: 'Ad-free music streaming for up to 6 people with lossless audio',
          platform: 'Apple',
          deliveryMethod: 'email',
          stock: 28,
          image: 'https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&h=300&fit=crop',
          features: ['90M+ Songs', 'Lossless Audio', 'Spatial Audio', 'Up to 6 Users'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 10,
          name: 'Nintendo Switch Online',
          category: 'Gaming',
          price: 19.99,
          description: 'Online play for Nintendo Switch with classic NES and SNES games',
          platform: 'Nintendo',
          deliveryMethod: 'code',
          stock: 30,
          image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop',
          features: ['Online Multiplayer', 'Classic Games Library', 'Cloud Saves', 'Special Offers'],
          duration: '1 Year',
          featured: false
        },
        {
          id: 11,
          name: 'HBO Max Premium',
          category: 'Streaming',
          price: 15.99,
          description: 'Stream HBO originals, blockbuster movies, and exclusive Max Originals',
          platform: 'HBO Max',
          deliveryMethod: 'email',
          stock: 17,
          image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=300&fit=crop',
          features: ['4K HDR', '3 Concurrent Streams', 'Download Content', 'HBO Originals'],
          duration: '1 Month',
          featured: true
        },
        {
          id: 12,
          name: 'Canva Pro',
          category: 'Software',
          price: 12.99,
          description: 'Professional design tools with premium templates and unlimited storage',
          platform: 'Canva',
          deliveryMethod: 'email',
          stock: 40,
          image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=400&h=300&fit=crop',
          features: ['Premium Templates', 'Brand Kit', 'Background Remover', 'Team Collaboration'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 13,
          name: 'Paramount+ Premium',
          category: 'Streaming',
          price: 11.99,
          description: 'Stream live sports, news, and thousands of movies and TV shows',
          platform: 'Paramount+',
          deliveryMethod: 'email',
          stock: 25,
          image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop',
          features: ['Live TV', 'Sports', 'Original Series', 'Download Content'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 14,
          name: 'Epic Games Store Credit',
          category: 'Gaming',
          price: 25.00,
          description: '$25 credit for Epic Games Store to buy games and in-game content',
          platform: 'Epic Games',
          deliveryMethod: 'code',
          stock: 50,
          image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop',
          features: ['$25 Store Credit', 'Buy Any Game', 'In-Game Purchases', 'No Expiration'],
          duration: 'One-time',
          featured: false
        },
        {
          id: 15,
          name: 'NordVPN Premium',
          category: 'Software',
          price: 11.99,
          description: 'Secure VPN with 5400+ servers worldwide and no activity logs',
          platform: 'NordVPN',
          deliveryMethod: 'email',
          stock: 32,
          image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=300&fit=crop',
          features: ['5400+ Servers', 'No Logs', '6 Devices', 'Threat Protection'],
          duration: '1 Month',
          featured: false
        },
        {
          id: 16,
          name: 'Amazon Prime Video',
          category: 'Streaming',
          price: 8.99,
          description: 'Stream thousands of movies and TV shows including Amazon Originals',
          platform: 'Amazon',
          deliveryMethod: 'email',
          stock: 45,
          image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&h=300&fit=crop',
          features: ['HD Streaming', '3 Concurrent Streams', 'Download Content', 'Original Series'],
          duration: '1 Month',
          featured: false
        }
      ];
      
      const mockCategories = [
        { id: 'streaming', name: 'Streaming Services' },
        { id: 'gaming', name: 'Gaming' },
        { id: 'software', name: 'Software' },
        { id: 'other', name: 'Other' }
      ];
      
      setProducts(mockProducts);
      setCategories(mockCategories);
    }
    
    setLoading(false);
  };

  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id));
  };

  const getProductsByCategory = (category) => {
    return products.filter(product => product.category === category);
  };

  const searchProducts = (query) => {
    return products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    );
  };

  const getRelatedProducts = (productId, category) => {
    return products
      .filter(product => product.id !== productId && product.category === category)
      .slice(0, 4);
  };

  const getFeaturedProducts = () => {
    return products.filter(product => product.featured).slice(0, 6);
  };

  const getProductsByPriceRange = (minPrice, maxPrice) => {
    return products.filter(product => 
      product.price >= minPrice && product.price <= maxPrice
    );
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    categories,
    loading,
    error,
    getProductById,
    getProductsByCategory,
    searchProducts,
    getRelatedProducts,
    getFeaturedProducts,
    getProductsByPriceRange,
    refetch: fetchProducts
  };
};