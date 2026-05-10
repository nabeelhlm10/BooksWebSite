const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const colors = require('colors');
const fs = require('fs');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

// Connect to DB and Start Server
const startServer = async () => {
    try {
        if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('localhost')) {
            console.log('Local MongoDB not running. Using mongodb-memory-server instead.'.yellow);
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            process.env.MONGO_URI = mongoServer.getUri();
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${mongoose.connection.host}`.cyan.underline);

        // Seed data automatically if DB is empty
        const Product = require('./models/Product');
        const count = await Product.countDocuments();
        if (count === 0 && fs.existsSync('./data/seeder.js')) {
            console.log('Waiting... Database empty. Seeding initial data...'.yellow);
            try {
                const seederContent = fs.readFileSync('./data/seeder.js', 'utf8');
                const productsMatch = seederContent.match(/const products = (\[[\s\S]*?\]);/);
                if (productsMatch) {
                    const products = eval(productsMatch[1]);
                    await Product.insertMany(products);
                    console.log('Dummy products seeded successfully!'.green);
                }
            } catch (err) {
                console.log(`Seeding error: ${err.message}`.red);
            }
        }

        app.listen(PORT, () => console.log(`Server running on port ${PORT}`.yellow.bold));
    } catch (err) {
        console.log(`Database Connection Error: ${err.message}`.red);
    }
};

startServer();
