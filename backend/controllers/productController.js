const mongoose = require('mongoose');
const Product = require('../models/Product');

const dummyProducts = [
    {
        _id: '1',
        title: 'Apple iPhone 15 Pro',
        description: 'Titanium design, A17 Pro chip, and the most powerful iPhone camera system ever.',
        price: 1099,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
        stock: 12,
        avgRating: 4.8,
        numReviews: 125
    },
    {
        _id: '2',
        title: 'MacBook Pro 16" M3',
        description: 'The most advanced chips ever built for a personal computer. Liquid Retina XDR display.',
        price: 2499,
        category: 'Computers',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
        stock: 5,
        avgRating: 4.9,
        numReviews: 89
    },
    {
        _id: '3',
        title: 'Sony Alpha a7 IV',
        description: '33MP full-frame sensor, 4K 60p video, and advanced tracking autofocus.',
        price: 2498,
        category: 'Cameras',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
        stock: 8,
        avgRating: 4.7,
        numReviews: 56
    },
    {
        _id: '4',
        title: 'Bose QuietComfort Ultra',
        description: 'World-class noise cancellation, quieter than ever before. Spatial audio.',
        price: 429,
        category: 'Audio',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
        stock: 20,
        avgRating: 4.6,
        numReviews: 210
    },
    {
        _id: '5',
        title: 'Logitech MX Master 3S',
        description: 'An icon remastered. Precision and tactile feedback for your workflow.',
        price: 99,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
        stock: 45,
        avgRating: 4.8,
        numReviews: 340
    },
    {
        _id: '6',
        title: 'Nintendo Switch OLED',
        description: 'The newest member of the Nintendo Switch family with a vibrant OLED screen.',
        price: 349,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1578303372216-f12a5c36417d?auto=format&fit=crop&q=80&w=800',
        stock: 25,
        avgRating: 4.8,
        numReviews: 560
    },
    {
        _id: '7',
        title: 'Apple Watch Ultra 2',
        description: 'The most rugged and capable Apple Watch. Designed for adventurers.',
        price: 799,
        category: 'Wearables',
        image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&q=80&w=800',
        stock: 14,
        avgRating: 4.7,
        numReviews: 89
    },
    {
        _id: '8',
        title: 'Dell UltraSharp 32" 4K',
        description: 'Experience pure brilliance on a 31.5-inch 4K monitor.',
        price: 899,
        category: 'Computers',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
        stock: 10,
        avgRating: 4.5,
        numReviews: 42
    }
];

const getProducts = async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.json(dummyProducts);
        }
        const products = await Product.find({});
        res.json(products);
    } catch (err) {
        res.json(dummyProducts);
    }
};

const getProductById = async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            const p = dummyProducts.find(x => x._id === req.params.id);
            return p ? res.json(p) : res.status(404).json({ message: 'Product not found' });
        }
        const product = await Product.findById(req.params.id);
        if (product) res.json(product);
        else res.status(404).json({ message: 'Product not found' });
    } catch (err) {
        res.status(404).json({ message: 'Product not found' });
    }
};

const createProduct = async (req, res) => {
    const { title, description, price, category, image, stock } = req.body;
    const product = new Product({ title, description, price, category, image, stock });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

const updateProduct = async (req, res) => {
    const { title, description, price, category, image, stock } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
        product.title = title || product.title;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.image = image || product.image;
        product.stock = stock || product.stock;
        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        await product.deleteOne();
        res.json({ message: 'Product removed' });
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

const createProductReview = async (req, res) => {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        const alreadyReviewed = product.reviews.find(
            (r) => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            return res.status(400).json({ message: 'Product already reviewed' });
        }

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
        };

        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.avgRating =
            product.reviews.reduce((acc, item) => item.rating + acc, 0) /
            product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct, createProductReview };
