export async function GET(request) {
    try {
        // Dynamically import db utils to avoid build-time issues
        const { getDb, buildNewsQuery, buildSortOptions, toObjectId } = await import('@/lib/db-utils');
        const db = await getDb();

        const url = new URL(request.url);
        const id = url.searchParams.get('id');
        const category = url.searchParams.get('category');
        const district = url.searchParams.get('district');
        const isBreaking = url.searchParams.get('isBreaking');
        const isFeatured = url.searchParams.get('isFeatured');
        const sort = url.searchParams.get('sort');
        const groupBy = url.searchParams.get('groupBy');
        const limit = url.searchParams.get('limit');

        // Handle single news item by ID
        if (id) {
            const news = await db.collection('news')
                .findOne({ _id: toObjectId(id) });

            if (!news) {
                return Response.json(
                    { success: false, message: 'News not found' },
                    { status: 404 }
                );
            }

            return Response.json({ success: true, data: news });
        }

        // Handle groupBy=district case
        if (groupBy === 'district') {
            // Group news by district and return district names that have news
            const districts = await db.collection('news')
                .aggregate([
                    {
                        $group: {
                            _id: '$district',
                            count: { $sum: 1 },
                            news: { $push: '$$ROOT' }
                        }
                    },
                    {
                        $project: {
                            district: '$_id',
                            count: 1,
                            _id: 0
                        }
                    }
                ])
                .toArray();

            return Response.json({ success: true, data: districts });
        }

        // Build query based on parameters
        let query = buildNewsQuery({
            category,
            district,
            isBreaking,
            isFeatured
        });

        let sortOptions = buildSortOptions(sort);

        // Get all news when no specific filters are applied
        let newsQuery = db.collection('news').find(query).sort(sortOptions);

        // Only apply limit if it's explicitly provided and greater than 0
        if (limit && parseInt(limit) > 0) {
            newsQuery = newsQuery.limit(parseInt(limit));
        }

        const news = await newsQuery.toArray();

        console.log('Total records fetched:', news.length);
        return Response.json({ success: true, data: news });
    } catch (error) {
        console.error('Error fetching news:', error);
        return Response.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// Handle popularity increment
export async function PATCH(request) {
    try {
        const { getDb, toObjectId } = await import('@/lib/db-utils');
        const db = await getDb();

        const url = new URL(request.url);
        const id = url.searchParams.get('id');

        if (!id) {
            return Response.json(
                { success: false, message: 'News ID is required' },
                { status: 400 }
            );
        }

        const result = await db.collection('news')
            .updateOne(
                { _id: toObjectId(id) },
                { $inc: { popularity: 1 } }
            );

        if (result.matchedCount === 0) {
            return Response.json(
                { success: false, message: 'News not found' },
                { status: 404 }
            );
        }

        return Response.json({ success: true, message: 'Popularity updated' });
    } catch (error) {
        console.error('Error updating popularity:', error);
        return Response.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}