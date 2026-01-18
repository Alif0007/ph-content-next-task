import { ObjectId } from 'mongodb';
import connectDB from './mongodb';

/**
 * Utility functions for database operations
 */

/**
 * Get database connection
 */
export async function getDb() {
    return await connectDB();
}

/**
 * Safely convert ID to ObjectId
 */
export function toObjectId(id) {
    if (ObjectId.isValid(id)) {
        return new ObjectId(id);
    }
    return id;
}

/**
 * Build query with proper validation
 */
export function buildNewsQuery(params = {}) {
    const query = {};

    if (params.category) {
        query.category = params.category.toLowerCase();
    }

    if (params.district) {
        query.district = params.district.toLowerCase();
    }

    // Only add isBreaking filter if it's explicitly provided as 'true' or 'false'
    if (params.isBreaking !== undefined && params.isBreaking !== null && params.isBreaking !== '') {
        query.isBreaking = params.isBreaking === 'true';
    }

    // Only add isFeatured filter if it's explicitly provided as 'true' or 'false'
    if (params.isFeatured !== undefined && params.isFeatured !== null && params.isFeatured !== '') {
        query.isFeatured = params.isFeatured === 'true';
    }

    return query;
}

/**
 * Build sort options
 */
export function buildSortOptions(sortParam = 'date') {
    const sortOptions = {};

    if (sortParam === 'popularity') {
        sortOptions.popularity = -1;
    } else {
        sortOptions.publishedDate = -1;
    }

    return sortOptions;
}

/**
 * Validate news document
 */
export function validateNewsDocument(doc) {
    const requiredFields = ['title', 'content', 'category', 'district', 'division'];
    const errors = [];

    for (const field of requiredFields) {
        if (!doc[field]) {
            errors.push(`${field} is required`);
        }
    }

    if (doc.title && doc.title.length > 200) {
        errors.push('Title must be less than 200 characters');
    }

    if (doc.content && doc.content.length > 50000) {
        errors.push('Content must be less than 50000 characters');
    }

    if (doc.category && !isValidCategory(doc.category)) {
        errors.push('Invalid category');
    }

    if (doc.district && !isValidDistrict(doc.district)) {
        errors.push('Invalid district');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate category
 */
function isValidCategory(category) {
    const validCategories = [
        'politics', 'business', 'sports', 'entertainment',
        'technology', 'health', 'education', 'crime'
    ];
    return validCategories.includes(category.toLowerCase());
}

/**
 * Validate district
 */
function isValidDistrict(district) {
    const validDistricts = [
        'dhaka', 'chittagong', 'khulna', 'rajshahi', 'sylhet',
        'barisal', 'rangpur', 'comilla', 'gazipur', 'narayanganj'
    ];
    return validDistricts.includes(district.toLowerCase());
}