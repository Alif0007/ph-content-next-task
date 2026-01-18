'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Leaflet components to prevent SSR issues
const MapContainer = dynamic(
    () => import('react-leaflet').then((mod) => mod.MapContainer),
    { ssr: false }
);

const TileLayer = dynamic(
    () => import('react-leaflet').then((mod) => mod.TileLayer),
    { ssr: false }
);

const Marker = dynamic(
    () => import('react-leaflet').then((mod) => mod.Marker),
    { ssr: false }
);

const Popup = dynamic(
    () => import('react-leaflet').then((mod) => mod.Popup),
    { ssr: false }
);

// Import Leaflet CSS dynamically
const LeafletCSS = () => {
    useEffect(() => {
        if (typeof window !== 'undefined') {
            import('leaflet/dist/leaflet.css');
        }
    }, []);

    return null;
};

// Bangladesh center coordinates
const BANGLADESH_CENTER = [23.6850, 90.3563];
const BANGLADESH_ZOOM = 7;

// Static district coordinates for Bangladesh
const DISTRICT_COORDINATES = {
    dhaka: [23.8103, 90.4125],
    chittagong: [22.3569, 91.7832],
    khulna: [22.8456, 89.5403],
    rajshahi: [24.3636, 88.6241],
    sylhet: [24.8949, 91.8687],
    barisal: [22.7010, 90.3535],
    rangpur: [25.7439, 89.2752],
    comilla: [23.4682, 91.3694],
    gazipur: [24.0022, 90.4268],
    narayanganj: [23.6872, 90.5091],
};

const MapComponent = ({ districts, districtsWithNews, onDistrictClick, selectedDistrict }) => {
    const [hoveredDistrict, setHoveredDistrict] = useState(null);
    const [districtNews, setDistrictNews] = useState({});
    const [loadingNews, setLoadingNews] = useState({});
    const [icons, setIcons] = useState({});
    const [leafletLoaded, setLeafletLoaded] = useState(false);
    const mapRef = useRef(null);

    // Initialize icons when component mounts
    useEffect(() => {
        if (typeof window !== 'undefined') {
            import('leaflet').then(leaflet => {
                const newIcons = {};
                districts.forEach(district => {
                    const hasNews = districtsWithNews.some(d => d.id === district.id);
                    try {
                        // Create a simple div icon instead of SVG to avoid createIcon issues
                        const customIcon = leaflet.divIcon({
                            html: `<div style="background-color: ${hasNews ? '#ef4444' : '#9ca3af'}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;">
                                <div style="width: 8px; height: 8px; background-color: white; border-radius: 50%;"></div>
                            </div>`,
                            className: 'custom-marker',
                            iconSize: [24, 24],
                            iconAnchor: [12, 12],
                            popupAnchor: [0, -12]
                        });
                        newIcons[district.id] = customIcon;
                    } catch (error) {
                        console.error('Error creating icon for district:', district.id, error);
                        // Fallback to default icon
                        newIcons[district.id] = leaflet.Icon.Default;
                    }
                });
                setIcons(newIcons);
                setLeafletLoaded(true);
            }).catch(error => {
                console.error('Error importing leaflet:', error);
            });
        }
    }, [districtsWithNews, districts]);

    // Ensure Leaflet CSS is loaded
    useEffect(() => {
        if (typeof window !== 'undefined') {
            import('leaflet/dist/leaflet.css');
        }
    }, []);

    // Effect to handle flying to selected district
    useEffect(() => {
        if (selectedDistrict && mapRef.current && DISTRICT_COORDINATES[selectedDistrict]) {
            const map = mapRef.current;
            if (map && typeof map.flyTo === 'function') {
                const position = DISTRICT_COORDINATES[selectedDistrict];
                map.flyTo(position, 10); // Fly to district with zoom level 10
            }
        }
    }, [selectedDistrict]);

    // Function to fetch news for a district
    const fetchDistrictNews = async (districtId) => {
        if (districtNews[districtId]) return; // Already fetched

        if (loadingNews[districtId]) return; // Already loading

        setLoadingNews(prev => ({ ...prev, [districtId]: true }));

        try {
            const response = await fetch(`/api/news?district=${districtId}&limit=3`);
            if (response.ok) {
                const data = await response.json();
                setDistrictNews(prev => ({
                    ...prev,
                    [districtId]: data.data || []
                }));
            }
        } catch (error) {
            console.error(`Error fetching news for ${districtId}:`, error);
        } finally {
            setLoadingNews(prev => ({
                ...prev,
                [districtId]: false
            }));
        }
    };

    const handleDistrictClick = (districtId) => {
        if (onDistrictClick) {
            onDistrictClick(districtId);
        }
    };

    const handleMarkerClick = (districtId) => {
        fetchDistrictNews(districtId);
        // Fly to district and show news
        if (onDistrictClick) {
            onDistrictClick(districtId);
        }
    };

    // Prepare markers for districts with news
    const markers = districts.map((district) => {
        const position = DISTRICT_COORDINATES[district.id];
        const hasNews = districtsWithNews.some(d => d.id === district.id);

        if (!position) return null; // Skip if coordinates not available

        const news = districtNews[district.id] || [];
        const isLoading = loadingNews[district.id];
        const icon = icons[district.id];

        return (
            <Marker
                key={district.id}
                position={position}
                icon={icon || undefined}
                eventHandlers={{
                    click: () => handleMarkerClick(district.id),
                    mouseover: () => setHoveredDistrict(district.id),
                    mouseout: () => setHoveredDistrict(null),
                }}
            >
                <Popup>
                    <div className="p-2 min-w-[250px]">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-bold text-lg">{district.name}</h3>
                                <p className="text-sm text-gray-600">{district.division} Division</p>
                            </div>
                            <div className={`w-3 h-3 rounded-full ${hasNews ? 'bg-red-500' : 'bg-gray-400'} ml-2`}></div>
                        </div>

                        <div className="mt-2">
                            {isLoading ? (
                                <p>Loading news...</p>
                            ) : news.length > 0 ? (
                                <>
                                    <p className="text-sm font-semibold mb-2">Latest News:</p>
                                    <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                        {news.map((article, idx) => (
                                            <div key={idx} className="text-xs border-b pb-2 last:border-b-0">
                                                <p className="font-medium truncate">{article.title}</p>
                                                <p className="text-gray-500 truncate">{article.content.substring(0, 80)}...</p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-sm">No recent news available</p>
                            )}
                        </div>

                        <button
                            className="mt-3 w-full bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
                            onClick={() => handleDistrictClick(district.id)}
                        >
                            View All News
                        </button>
                    </div>
                </Popup>
            </Marker>
        );
    }).filter(Boolean); // Remove null entries

    return (
        <div className="w-full h-full relative overflow-hidden rounded-lg">
            <LeafletCSS />
            {leafletLoaded ? (
                <MapContainer
                    center={BANGLADESH_CENTER}
                    zoom={BANGLADESH_ZOOM}
                    style={{ height: '100%', width: '100%' }}
                    className="rounded-lg"
                    whenCreated={(map) => {
                        mapRef.current = map;
                        // Add zoom controls manually
                        if (typeof window !== 'undefined' && map && map.getContainer) {
                            import('leaflet').then(L => {
                                try {
                                    const zoomControl = L.control.zoom();
                                    zoomControl.addTo(map);
                                } catch (error) {
                                    console.error('Error adding zoom control:', error);
                                }
                            }).catch(error => {
                                console.error('Error importing leaflet for zoom control:', error);
                            });
                        }
                    }}
                    whenReady={(map) => {
                        // Add zoom controls manually
                        if (typeof window !== 'undefined' && map && map.getContainer) {
                            import('leaflet').then(L => {
                                try {
                                    const zoomControl = L.control.zoom();
                                    zoomControl.addTo(map);
                                } catch (error) {
                                    console.error('Error adding zoom control in whenReady:', error);
                                }
                            }).catch(error => {
                                console.error('Error importing leaflet for zoom control in whenReady:', error);
                            });
                        }
                    }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {markers}
                </MapContainer>
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
                        <p className="text-gray-600">Loading map...</p>
                    </div>
                </div>
            )}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md border z-[1000]">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span className="text-sm">With News</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                    <span className="text-sm">No News</span>
                </div>
            </div>
        </div>
    );
};

export default MapComponent;