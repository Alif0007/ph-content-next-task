'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import NewsCard from '@/components/News/NewsCard';

// Static district data for Bangladesh
const DISTRICT_DATA = {
    dhaka: { name: 'Dhaka', division: 'Dhaka' },
    chittagong: { name: 'Chittagong', division: 'Chittagong' },
    khulna: { name: 'Khulna', division: 'Khulna' },
    rajshahi: { name: 'Rajshahi', division: 'Rajshahi' },
    sylhet: { name: 'Sylhet', division: 'Sylhet' },
    barisal: { name: 'Barisal', division: 'Barisal' },
    rangpur: { name: 'Rangpur', division: 'Rangpur' },
    comilla: { name: 'Comilla', division: 'Chittagong' },
    gazipur: { name: 'Gazipur', division: 'Dhaka' },
    narayanganj: { name: 'Narayanganj', division: 'Dhaka' },
};

export default function DistrictDetailPage() {
    const { district } = useParams();
    const router = useRouter();
    const [districtInfo, setDistrictInfo] = useState(null);
    const [news, setNews] = useState([]);
    const [filteredNews, setFilteredNews] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('date'); // 'date' or 'popularity'
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!district) return;

        // Get district info
        const info = DISTRICT_DATA[district] || {
            name: district.charAt(0).toUpperCase() + district.slice(1),
            division: 'Unknown'
        };
        setDistrictInfo(info);

        // Fetch district news
        const fetchDistrictNews = async () => {
            try {
                const response = await fetch(`/api/news?district=${district}&sort=${sortBy}`);

                if (!response.ok) {
                    console.error('Fetch failed:', response.status);
                    return;
                }

                const json = await response.json();
                setNews(json.data || []);

                // Extract unique categories
                const uniqueCategories = [...new Set(json.data?.map(item => item.category) || [])];
                setCategories(uniqueCategories);

                // Calculate stats
                const categoryCounts = {};
                (json.data || []).forEach(item => {
                    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
                });
                setStats(categoryCounts);
            } catch (error) {
                console.error('Error fetching district news:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDistrictNews();
    }, [district, sortBy]);

    useEffect(() => {
        // Filter news based on selected category
        if (selectedCategory === 'all') {
            setFilteredNews(news);
        } else {
            setFilteredNews(news.filter(item => item.category === selectedCategory));
        }
    }, [news, selectedCategory]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-10">Loading district news...</div>
            </div>
        );
    }

    if (!districtInfo) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-10">District not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="mb-6">
                    <Link href="/saradesh" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        Back to Map
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
                        <h1 className="text-4xl font-bold mb-2 capitalize">{districtInfo.name} District</h1>
                        <p className="text-blue-100 text-lg">Division: {districtInfo.division}</p>
                    </div>

                    <div className="p-6">
                        {/* Statistics Chart */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">News Statistics by Category</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {Object.entries(stats).map(([category, count]) => (
                                    <div key={category} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl shadow-sm border border-blue-100 text-center transition-transform duration-200 hover:scale-105">
                                        <div className="text-3xl font-bold text-blue-700 mb-1">{count}</div>
                                        <div className="text-sm text-gray-600 font-medium capitalize">{category}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Filters and Sorting */}
                        <div className="mb-8 bg-gray-50 p-6 rounded-xl">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter & Sort Options</h3>
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="flex-1">
                                    <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 mb-2">
                                        Filter by Category
                                    </label>
                                    <select
                                        id="categoryFilter"
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    >
                                        <option value="all">All Categories</option>
                                        {categories.map(category => (
                                            <option key={category} value={category} className="capitalize">{category}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex-1">
                                    <label htmlFor="sortOrder" className="block text-sm font-medium text-gray-700 mb-2">
                                        Sort By
                                    </label>
                                    <select
                                        id="sortOrder"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    >
                                        <option value="date">Date</option>
                                        <option value="popularity">Popularity</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* News List */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                News in {districtInfo.name} <span className="text-blue-600">({filteredNews.length} articles)</span>
                            </h2>

                            {filteredNews.length === 0 ? (
                                <div className="text-center py-16 bg-gray-50 rounded-xl">
                                    <div className="text-gray-400 mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-medium text-gray-600 mb-2">No News Found</h3>
                                    <p className="text-gray-500">There are no news articles available for this district and category combination.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {filteredNews.map((article) => (
                                        <NewsCard key={article._id} article={article} size="normal" />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}