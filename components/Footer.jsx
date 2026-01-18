import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-12 mt-16">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">PH Newspaper</h3>
                        <p className="text-blue-200 text-sm">
                            Bringing you the latest and most reliable news from across Bangladesh.
                            Stay informed with our comprehensive coverage of national and international events.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Sections</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Home</Link></li>
                            <li><Link href="/news" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Latest News</Link></li>
                            <li><Link href="/news/politics" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Politics</Link></li>
                            <li><Link href="/news/sports" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Sports</Link></li>
                            <li><Link href="/news/business" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Business</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Special Features</h4>
                        <ul className="space-y-2">
                            <li><Link href="/saradesh" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Sara Desh Map</Link></li>
                            <li><Link href="/news/breaking" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Breaking News</Link></li>
                            <li><Link href="/news/popular" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Popular Today</Link></li>
                            <li><Link href="/about" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">About Us</Link></li>
                            <li><Link href="/contact" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" className="bg-blue-600 hover:bg-blue-700 rounded-full w-10 h-10 flex items-center justify-center transition-colors duration-200">
                                <span className="sr-only">Facebook</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                                </svg>
                            </a>
                            <a href="#" className="bg-blue-400 hover:bg-blue-500 rounded-full w-10 h-10 flex items-center justify-center transition-colors duration-200">
                                <span className="sr-only">Twitter</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                </svg>
                            </a>
                            <a href="#" className="bg-blue-800 hover:bg-blue-900 rounded-full w-10 h-10 flex items-center justify-center transition-colors duration-200">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12.5 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm-2 15h-3v-6h3v6zm-1.5-6.7c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm6.5 6.7h-3v-3c0-.6-.4-1-1-1s-1 .4-1 1v3h-3v-6h2.5v1h.5v-1h2.5v6z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                        <p className="text-blue-200 text-sm">
                            Subscribe to our newsletter for daily updates.
                        </p>
                    </div>
                </div>

                <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-300 text-sm">
                    <p>&copy; {currentYear} PH Newspaper. All rights reserved. | Privacy Policy | Terms of Service</p>
                </div>
            </div>
        </footer>
    );
}