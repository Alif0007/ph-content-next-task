'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NewsCard from '@/components/News/NewsCard';

export default function NewsPage() {
    const [breakingNews, setBreakingNews] = useState([]);
    const [featuredHeadlines, setFeaturedHeadlines] = useState([]);
    const [latestNews, setLatestNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API calls
        const fetchData = async () => {
            try {
                // Fetch breaking news
                const breakingResponse = await fetch('/api/news?isBreaking=true');

                if (!breakingResponse.ok) {
                    console.error('Fetch failed:', breakingResponse.status);
                    return;
                }

                const breakingJson = await breakingResponse.json();
                setBreakingNews(breakingJson.data?.slice(0, 5) || []);

                // Fetch featured headlines
                const featuredResponse = await fetch('/api/news?isFeatured=true');

                if (!featuredResponse.ok) {
                    console.error('Fetch failed:', featuredResponse.status);
                    return;
                }

                const featuredJson = await featuredResponse.json();
                setFeaturedHeadlines(featuredJson.data?.slice(0, 3) || []);

                // Fetch latest news
                const latestResponse = await fetch('/api/news?sort=date');

                if (!latestResponse.ok) {
                    console.error('Fetch failed:', latestResponse.status);
                    return;
                }

                const latestJson = await latestResponse.json();
                setLatestNews(latestJson.data?.slice(0, 10) || []);
            } catch (error) {
                console.error('Error fetching news:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-10">Loading news...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Breaking News Banner */}
                {breakingNews.length > 0 && (
                    <section className="mb-10 overflow-hidden rounded-2xl shadow-xl">
                        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
                            <div className="flex items-center mb-4">
                                <div className="mr-3 p-2 bg-red-800 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold">🚨 Breaking News</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {breakingNews.map((article) => (
                                    <Link
                                        key={article._id}
                                        href={`/news/${article.category}/${article._id}`}
                                        className="bg-red-800 bg-opacity-30 backdrop-blur-sm p-4 rounded-xl hover:bg-opacity-50 transition-all duration-300 transform hover:-translate-y-1"
                                    >
                                        <h3 className="font-bold text-lg mb-2">{article.title}</h3>
                                        <p className="text-sm opacity-90">{article.content.substring(0, 100)}...</p>
                                        <div className="mt-2 text-xs opacity-75">{new Date(article.date).toLocaleDateString()}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Featured Headlines */}
                <section className="mb-12">
                    <div className="flex items-center mb-6">
                        <div className="h-1 w-12 bg-blue-600 rounded-full mr-4"></div>
                        <h2 className="text-3xl font-bold text-gray-800">Featured Headlines</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredHeadlines.map((article) => (
                            <NewsCard key={article._id} article={article} size="normal" />
                        ))}
                    </div>
                </section>

                {/* Latest News */}
                <section className="mb-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <div className="flex items-center">
                            <div className="h-1 w-12 bg-blue-600 rounded-full mr-4"></div>
                            <h2 className="text-3xl font-bold text-gray-800">Latest News</h2>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                                <option>All Categories</option>
                                <option>Politics</option>
                                <option>Business</option>
                                <option>Sports</option>
                                <option>Entertainment</option>
                                <option>Technology</option>
                                <option>Health</option>
                                <option>Education</option>
                                <option>Crime</option>
                            </select>
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                                Load More
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {latestNews.map((article) => (
                            <NewsCard key={article._id} article={article} size="normal" />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}