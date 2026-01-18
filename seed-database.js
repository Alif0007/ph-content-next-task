#!/usr/bin/env node

// Script to seed the database with initial data
require('dotenv').config({ path: './.env.local' }); // Load environment variables from .env.local file
const { MongoClient } = require('mongodb');
const { mockNewsData } = require('./scripts/seed-data');

async function seedDatabase() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        console.error('Error: MONGODB_URI environment variable is not set.');
        console.log('Please create a .env.local file with your MongoDB connection string.');
        console.log('Example: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ph_newspaper');
        process.exit(1);
    }

    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('ph_newspaper');

        // Check if news collection already has data
        const existingCount = await db.collection('news').countDocuments();

        if (existingCount > 0) {
            console.log(`Database already contains ${existingCount} news articles. Skipping seed.`);
            return;
        }

        console.log('Seeding database with sample news data...');
        const result = await db.collection('news').insertMany(mockNewsData);
        console.log(`Successfully inserted ${result.insertedCount} news articles.`);

        // Create indexes for better performance
        await db.collection('news').createIndex({ category: 1 });
        await db.collection('news').createIndex({ district: 1 });
        await db.collection('news').createIndex({ isBreaking: 1 });
        await db.collection('news').createIndex({ isFeatured: 1 });
        await db.collection('news').createIndex({ publishedDate: -1 });
        await db.collection('news').createIndex({ popularity: -1 });

        console.log('Created database indexes for improved performance.');
        console.log('Database seeding completed successfully!');
    } catch (error) {
        console.error('Error during database seeding:', error);
    } finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}

if (require.main === module) {
    seedDatabase().catch(console.error);
}

module.exports = seedDatabase;