import Link from 'next/link';

export default function NewsCard({ article, size = 'normal' }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    const getContentPreview = (content, maxLength = 150) => {
        return content.length > maxLength
            ? content.substring(0, maxLength) + '...'
            : content;
    };

    return (
        <div className={`bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 ${size === 'large' ? 'md:col-span-2' : ''}`}>
            {article.image && (
                <div className="relative overflow-hidden">
                    <img
                        src={article.image}
                        alt={article.title}
                        className={`w-full object-cover transition-transform duration-300 hover:scale-105 ${size === 'large' ? 'h-64' : 'h-48'
                            }`}
                    />
                    <div className="absolute top-3 right-3">
                        <span className={`inline-block text-xs px-2 py-1 rounded ${article.isBreaking
                                ? 'bg-red-500 text-white'
                                : article.isFeatured
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-500 text-white'
                            }`}>
                            {article.category}
                        </span>
                    </div>
                </div>
            )}
            <div className="p-5">
                <div className="mb-3">
                    <Link href={`/news/${article.category}/${article._id}`}>
                        <h3 className={`font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200 ${size === 'large' ? 'text-xl' : 'text-lg'
                            }`}>
                            {article.title}
                        </h3>
                    </Link>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {getContentPreview(article.content, size === 'large' ? 250 : 150)}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(article.publishedDate)}
                    </span>
                    <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {article.popularity} views
                    </span>
                </div>
            </div>
        </div>
    );
}