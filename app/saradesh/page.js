'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Static district data for Bangladesh
const DISTRICTS = [
    { id: 'dhaka', name: 'Dhaka', division: 'Dhaka', lat: 23.8103, lng: 90.4125 },
    { id: 'chittagong', name: 'Chittagong', division: 'Chittagong', lat: 22.3569, lng: 91.7832 },
    { id: 'khulna', name: 'Khulna', division: 'Khulna', lat: 22.8456, lng: 89.5403 },
    { id: 'rajshahi', name: 'Rajshahi', division: 'Rajshahi', lat: 24.3636, lng: 88.6241 },
    { id: 'sylhet', name: 'Sylhet', division: 'Sylhet', lat: 24.8949, lng: 91.8687 },
    { id: 'barisal', name: 'Barisal', division: 'Barisal', lat: 22.7010, lng: 90.3535 },
    { id: 'rangpur', name: 'Rangpur', division: 'Rangpur', lat: 25.7439, lng: 89.2752 },
    { id: 'comilla', name: 'Comilla', division: 'Chittagong', lat: 23.4682, lng: 91.3694 },
    { id: 'gazipur', name: 'Gazipur', division: 'Dhaka', lat: 24.0022, lng: 90.4268 },
    { id: 'narayanganj', name: 'Narayanganj', division: 'Dhaka', lat: 23.6872, lng: 90.5091 },
];

// Dynamically import the MapComponent to prevent SSR issues
const MapComponent = dynamic(() => import('@/components/Map/MapComponent'), {
    ssr: false,
    loading: () => <div className="bg-gray-200 h-96 w-full rounded-lg flex items-center justify-center">Loading map...</div>
});

export default function SaraDeshPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredDistricts, setFilteredDistricts] = useState(DISTRICTS);
    const [districtsWithNews, setDistrictsWithNews] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [mapLoaded, setMapLoaded] = useState(false);
    const searchRef = useRef(null);
    const router = useRouter();

    useEffect(() => {
        // Fetch districts that have news
        const fetchDistrictsWithNews = async () => {
            try {
                const response = await fetch('/api/news?groupBy=district');
                if (response.ok) {
                    const data = await response.json();
                    // Extract district IDs from the response
                    const districtIds = data.data?.map(item => item.district) || [];
                    // Filter districts based on the response
                    const districtsWithNews = DISTRICTS.filter(district =>
                        districtIds.includes(district.id)
                    );
                    setDistrictsWithNews(districtsWithNews);
                } else {
                    setDistrictsWithNews(DISTRICTS); // Fallback to all districts
                }
            } catch (error) {
                console.error('Error fetching districts with news:', error);
                setDistrictsWithNews(DISTRICTS); // Fallback to all districts
            }
        };

        fetchDistrictsWithNews();
    }, []);

    useEffect(() => {
        // Filter districts based on search query
        if (searchQuery.trim()) {
            const filtered = DISTRICTS.filter(district =>
                district.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                district.division.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredDistricts(filtered);
        } else {
            setFilteredDistricts(DISTRICTS);
        }
    }, [searchQuery]);

    const handleDistrictClick = (districtId) => {
        router.push(`/saradesh/${districtId}`);
        setSelectedDistrict(districtId);
    };

    const handleSuggestionClick = (district) => {
        setSearchQuery(district.name);
        setShowSuggestions(false);
        handleDistrictClick(district.id);
    };

    const handleMapDistrictClick = (districtId) => {
        handleDistrictClick(districtId);
    };

    const handleMapLoad = () => {
        setMapLoaded(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Sara Desh - Map-Based News</h1>
                    <p className="text-gray-600">Explore news from across Bangladesh through our interactive map</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Map and Search */}
                    <div className="space-y-6">
                        <div className="relative " ref={searchRef}>
                            <input
                                type="text"
                                placeholder="Search by district..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                            />
                            {showSuggestions && filteredDistricts.length > 0 && (
                                <div className="absolute z-[9999] w-full bg-white border border-gray-200 rounded-xl shadow-xl mt-2 max-h-60 overflow-y-auto">
                                    {filteredDistricts.map((district) => {
                                        const hasNews = districtsWithNews.some(d => d.id === district.id);
                                        return (
                                            <div
                                                key={district.id}
                                                className="p-4 hover:bg-blue-50 cursor-pointer border-b last:border-b-0 border-gray-100 transition-colors duration-200"
                                                onClick={() => handleSuggestionClick(district)}
                                            >
                                                <div className="font-medium text-gray-800 flex items-center">
                                                    {district.name}
                                                    {hasNews && (
                                                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            With News
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-sm text-gray-600">{district.division} Division</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white">
                                <h2 className="text-xl font-semibold flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    Interactive Bangladesh Map
                                </h2>
                            </div>
                            <div className="p-4 bg-blue-50 h-96 rounded-b-2xl">
                                <MapComponent
                                    districts={DISTRICTS}
                                    districtsWithNews={districtsWithNews}
                                    onDistrictClick={handleMapDistrictClick}
                                    selectedDistrict={selectedDistrict}
                                    onLoad={handleMapLoad}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: District List */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <div className="bg-gradient-to-r from-green-600 to-emerald-700 p-4 text-white">
                                <h2 className="text-xl font-semibold flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                    </svg>
                                    Available Districts with News
                                </h2>
                            </div>
                            <div className="p-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {DISTRICTS.map((district) => {
                                        const hasNews = districtsWithNews.some(d => d.id === district.id);
                                        return (
                                            <div
                                                key={district.id}
                                                onClick={() => hasNews && handleDistrictClick(district.id)}
                                                className={`p-4 rounded-xl border transition-all duration-200 ${hasNews
                                                    ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:shadow-md cursor-pointer hover:from-green-100 hover:to-emerald-100 transform hover:-translate-y-0.5'
                                                    : 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 opacity-70 cursor-not-allowed'
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h3 className="font-semibold text-gray-800">{district.name}</h3>
                                                        <p className="text-sm text-gray-600">{district.division} Division</p>
                                                    </div>
                                                    <div className={`w-3 h-3 rounded-full ${hasNews ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                                </div>
                                                {!hasNews && <p className="text-xs text-red-500 mt-2 font-medium">No news available</p>}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6 border border-blue-100">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                                About Sara Desh
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                Explore news from across Bangladesh through our interactive map. Click on district markers
                                to see local news, or browse from the list above. Each district shows news categorized by
                                topic and sorted by popularity or date.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}