import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

let client;
let db;

export async function connectDB() {
    if (db) return db;

    if (!uri) {
        if (process.env.NODE_ENV !== 'production') {
            // During build time or in development without DB, create a mock connection
            // This allows the build to proceed without requiring a real DB connection
            return {
                collection: () => ({
                    find: () => ({ toArray: () => Promise.resolve([]) }),
                    findOne: () => Promise.resolve(null),
                    insertMany: () => Promise.resolve({ insertedCount: 0 }),
                    updateOne: () => Promise.resolve({ matchedCount: 0 }),
                    countDocuments: () => Promise.resolve(0),
                    createIndex: () => Promise.resolve(),
                })
            };
        } else {
            throw new Error('Please add your MongoDB URI to .env.local');
        }
    }

    client = new MongoClient(uri);
    await client.connect();
    db = client.db('ph_newspaper');

    return db;
}

// Export default for backward compatibility
export default connectDB;