'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NewsCard from '@/components/News/NewsCard';

export default function NewsDetailPage() {
    const { category, id } = useParams();
    const [article, setArticle] = useState(null);
    const [relatedArticles, setRelatedArticles] = useState([]);
    const [breakingNews, setBreakingNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                // Fetch the main article
                const response = await fetch(`/api/news?id=${id}`);

                if (!response.ok) {
                    console.error('Fetch failed:', response.status);
                    return;
                }

                const json = await response.json();
                setArticle(json.data || null);

                // Increment popularity count
                await fetch(`/api/news?id=${id}`, { method: 'PATCH' });

                // Fetch related articles in the same category
                const relatedResponse = await fetch(`/api/news?category=${category}&limit=5`);

                if (relatedResponse.ok) {
                    const relatedJson = await relatedResponse.json();
                    setRelatedArticles(relatedJson.data?.filter(item => item._id !== id) || []);
                }

                // Fetch breaking news
                const breakingResponse = await fetch('/api/news?isBreaking=true&limit=3');

                if (breakingResponse.ok) {
                    const breakingJson = await breakingResponse.json();
                    setBreakingNews(breakingJson.data || []);
                }
            } catch (error) {
                console.error('Error fetching article:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id && category) {
            fetchArticle();
        }
    }, [id, category]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-10">Loading article...</div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-10">Article not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Breaking News Section */}
                {breakingNews.length > 0 && (
                    <section className="mb-8 overflow-hidden rounded-2xl shadow-lg">
                        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4">
                            <div className="flex items-center mb-2">
                                <div className="mr-3 p-1 bg-red-800 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold">🚨 Breaking News</h2>
                            </div>
                            <div className="space-y-1">
                                {breakingNews.map((news) => (
                                    <Link
                                        key={news._id}
                                        href={`/news/${news.category}/${news._id}`}
                                        className="block text-red-100 hover:text-white hover:underline"
                                    >
                                        {news.title}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Main Article */}
                <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <Link
                            href={`/news/${category}`}
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                            </svg>
                            Back to {category} News
                        </Link>
                    </div>
                    
                    <div className="p-6 md:p-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{article.title}</h1>

                        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                            <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full font-medium">
                                {article.category}
                            </span>
                            <div className="flex items-center text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {new Date(article.publishedDate).toLocaleDateString()}
                            </div>
                            <div className="flex items-center text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                Views: {article.popularity}
                            </div>
                        </div>

                        {article.image && (
                            <div className="mb-8 rounded-xl overflow-hidden shadow-md">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-64 md:h-96 object-cover"
                                />
                            </div>
                        )}

                        <div className="prose max-w-none">
                            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                                {article.content}
                            </p>
                        </div>
                    </div>
                </article>

                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                    <section className="mt-12">
                        <div className="mb-2 flex items-center">
                            <div className="h-1 w-12 bg-blue-600 rounded-full mr-4"></div>
                            <h2 className="text-2xl font-bold text-gray-800">Related Articles</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {relatedArticles.map((related) => (
                                <NewsCard key={related._id} article={related} size="normal" />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}