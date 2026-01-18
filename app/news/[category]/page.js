'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NewsCard from '@/components/News/NewsCard';

export default function CategoryPage() {
    const { category } = useParams();
    const [news, setNews] = useState([]);
    const [filteredNews, setFilteredNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState('date'); // 'date' or 'popularity'
    const newsPerPage = 10;

    useEffect(() => {
        const fetchCategoryNews = async () => {
            try {
                const response = await fetch(`/api/news?category=${category}&sort=${sortBy}`);

                if (!response.ok) {
                    console.error('Fetch failed:', response.status);
                    return;
                }

                const json = await response.json();
                setNews(json.data || []);
            } catch (error) {
                console.error('Error fetching category news:', error);
            } finally {
                setLoading(false);
            }
        };

        if (category) {
            fetchCategoryNews();
        }
    }, [category, sortBy]);

    useEffect(() => {
        // Apply pagination and sorting
        let sortedNews = [...news];

        if (sortBy === 'popularity') {
            sortedNews.sort((a, b) => b.popularity - a.popularity);
        } else {
            sortedNews.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
        }

        const startIndex = (currentPage - 1) * newsPerPage;
        const endIndex = startIndex + newsPerPage;
        setFilteredNews(sortedNews.slice(startIndex, endIndex));
    }, [news, currentPage, sortBy]);

    const totalPages = Math.ceil(news.length / newsPerPage);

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
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2 capitalize">{category} News</h1>
                    <div className="h-1 w-24 bg-blue-600 rounded-full mx-auto mt-2"></div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                            <div>
                                <p className="text-gray-700 font-medium">
                                    Showing {Math.min(currentPage * newsPerPage, news.length)} of {news.length} articles
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                >
                                    <option value="date">Sort by Date</option>
                                    <option value="popularity">Sort by Popularity</option>
                                </select>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className={`px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                                    >
                                        Previous
                                    </button>

                                    <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
                                        Page {currentPage} of {totalPages}
                                    </span>

                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages || totalPages === 0}
                                        className={`px-4 py-2 rounded-lg ${currentPage === totalPages || totalPages === 0 ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        {filteredNews.length === 0 ? (
                            <div className="text-center py-16 bg-gray-50 rounded-xl">
                                <div className="text-gray-400 mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-medium text-gray-600 mb-2">No News Found</h3>
                                <p className="text-gray-500">There are no news articles available in this category.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredNews.map((article) => (
                                    <NewsCard key={article._id} article={article} size="normal" />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Pagination controls for mobile */}
                {totalPages > 1 && (
                    <div className="mt-8 flex justify-center md:hidden">
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                            >
                                Previous
                            </button>

                            <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
                                Page {currentPage} of {totalPages}
                            </span>

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 rounded-lg ${currentPage === totalPages ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}