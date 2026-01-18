'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const categories = [
    { id: 'politics', name: 'Politics' },
    { id: 'business', name: 'Business' },
    { id: 'sports', name: 'Sports' },
    { id: 'entertainment', name: 'Entertainment' },
    { id: 'technology', name: 'Technology' },
    { id: 'health', name: 'Health' },
    { id: 'education', name: 'Education' },
    { id: 'crime', name: 'Crime' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => {
        return pathname === path || pathname.startsWith(path);
    };

    return (
        <nav className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white shadow-xl sticky top-0 z-50">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex justify-between items-center h-18 py-4">
                    <div className="flex items-center">
                        <Link href="/" className="text-2xl font-bold flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6" />
                            </svg>
                            PH Newspaper
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        <Link
                            href="/saradesh"
                            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive('/saradesh') ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'}
                                }`}
                        >
                            Sara Desh
                        </Link>
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={`/news/${category.id}`}
                                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive(`/news/${category.id}`) ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'}
                                    }`}
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md hover:text-white hover:bg-blue-700 focus:outline-none transition-colors duration-200"
                        >
                            <svg
                                className="h-6 w-6"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden pb-4">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <Link
                                href="/saradesh"
                                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${isActive('/saradesh') ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'}
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Sara Desh
                            </Link>
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={`/news/${category.id}`}
                                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${isActive(`/news/${category.id}`) ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'}
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}