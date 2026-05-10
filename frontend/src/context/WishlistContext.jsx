import { createContext, useState, useEffect, useContext } from 'react';

export const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(
        JSON.parse(localStorage.getItem('wishlist')) || []
    );

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    const addToWishlist = (product) => {
        if (!wishlist.find(p => p._id === product._id)) {
            setWishlist(prev => [...prev, product]);
        }
    };

    const removeFromWishlist = (id) => {
        setWishlist(prev => prev.filter(p => p._id !== id));
    };

    const isWishlisted = (id) => wishlist.some(p => p._id === id);

    const toggleWishlist = (product) => {
        if (isWishlisted(product._id)) removeFromWishlist(product._id);
        else addToWishlist(product);
    };

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted, removeFromWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};
