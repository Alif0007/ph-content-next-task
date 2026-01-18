import clientPromise from './mongodb';
import { mockNewsData } from '../scripts/seed-data';

async function seedDatabase() {
    try {
        const client = await clientPromise;
        const db = client.db('ph_newspaper');

        // Check if news collection already has data
        const count = await db.collection('news').countDocuments();

        if (count === 0) {
            console.log('Seeding database with mock news data...');
            await db.collection('news').insertMany(mockNewsData);
            console.log('Database seeded successfully!');
        } else {
            console.log(`Database already has ${count} news articles, skipping seed.`);
        }
    } catch (error) {
        console.error('Error seeding database:', error);
    }
}

export default seedDatabase;