const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const products = [
    {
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
        title: 'MacBook Pro 16" M3',
        description: 'The most advanced chips ever built for a personal computer. Breathtaking Liquid Retina XDR display.',
        price: 2499,
        category: 'Computers',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
        stock: 5,
        avgRating: 4.9,
        numReviews: 89
    },
    {
        title: 'Sony Alpha a7 IV',
        description: '33MP full-frame sensor, 4K 60p video, and advanced real-time tracking autofocus.',
        price: 2498,
        category: 'Cameras',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
        stock: 8,
        avgRating: 4.7,
        numReviews: 56
    },
    {
        title: 'Bose QuietComfort Ultra',
        description: 'World-class noise cancellation, quieter than ever before. Paradigm-shifting spatial audio.',
        price: 429,
        category: 'Audio',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
        stock: 20,
        avgRating: 4.6,
        numReviews: 210
    },
    {
        title: 'Logitech MX Master 3S',
        description: 'An icon remastered. Feel every moment of your workflow with even more precision and tactile feedback.',
        price: 99,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
        stock: 45,
        avgRating: 4.8,
        numReviews: 340
    },
    {
        title: 'Dell UltraSharp 32" 4K',
        description: 'Experience pure brilliance on a 31.5-inch 4K monitor with IPS Black technology and a wide color gamut.',
        price: 899,
        category: 'Computers',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
        stock: 10,
        avgRating: 4.5,
        numReviews: 42
    },
    {
        title: 'Keychron Q1 Mechanical Keyboard',
        description: 'A fully customizable 75% layout mechanical keyboard packed with all premium features.',
        price: 169,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
        stock: 15,
        avgRating: 4.9,
        numReviews: 78
    },
    {
        title: 'Nintendo Switch OLED',
        description: 'The newest member of the Nintendo Switch family. Features a vibrant 7-inch OLED screen.',
        price: 349,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1578303372216-f12a5c36417d?auto=format&fit=crop&q=80&w=800',
        stock: 25,
        avgRating: 4.8,
        numReviews: 560
    },
    {
        title: 'SteelSeries Arctis Nova Pro',
        description: 'Almighty Audio is here. Transport yourself to another world with Pro-grade acoustics.',
        price: 349,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800',
        stock: 18,
        avgRating: 4.6,
        numReviews: 120
    },
    {
        title: 'Apple Watch Ultra 2',
        description: 'The most rugged and capable Apple Watch. Designed for athletes and adventurers.',
        price: 799,
        category: 'Wearables',
        image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&q=80&w=800',
        stock: 14,
        avgRating: 4.7,
        numReviews: 89
    }
];

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        const createdProducts = await Product.insertMany(products);
        console.log('Data Imported!'.green.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

importData();
