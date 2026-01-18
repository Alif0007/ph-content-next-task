// Mock data for seeding the database during development
const mockNewsData = [
    {
        title: "Prime Minister Announces New Economic Policy",
        content: "The Prime Minister of Bangladesh announced a new economic policy aimed at boosting the country's GDP growth. The policy focuses on digital transformation, infrastructure development, and attracting foreign investment. Experts believe this could lead to significant improvements in the nation's economic landscape over the next five years.",
        category: "politics",
        district: "dhaka",
        division: "Dhaka",
        image: "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-15"),
        popularity: 1240,
        isBreaking: true,
        isFeatured: true
    },
    {
        title: "Stock Market Reaches All-Time High",
        content: "The Dhaka Stock Exchange reached a record high today as investor confidence soared following positive economic indicators. The index crossed 7,000 points for the first time in history, signaling strong market sentiment and potential growth opportunities for investors.",
        category: "business",
        district: "dhaka",
        division: "Dhaka",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-14"),
        popularity: 890,
        isBreaking: false,
        isFeatured: true
    },
    {
        title: "Bangladesh Wins Cricket Series Against Pakistan",
        content: "The Bangladesh cricket team secured a historic victory against Pakistan in a thrilling series finale. The match went into the final over with Bangladesh needing 12 runs, and young batsman Liton Das hit a six to seal the win. Fans across the country celebrated the victory with great enthusiasm.",
        category: "sports",
        district: "chittagong",
        division: "Chittagong",
        image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-13"),
        popularity: 2100,
        isBreaking: true,
        isFeatured: true
    },
    {
        title: "New Film Festival Announced in Dhaka",
        content: "The annual Dhaka International Film Festival is scheduled to begin next month, featuring films from over 50 countries. This year's theme focuses on climate change and social justice, with screenings taking place at multiple venues across the capital city.",
        category: "entertainment",
        district: "dhaka",
        division: "Dhaka",
        image: "https://images.unsplash.com/photo-1574717024456-4444c0f0bfc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-12"),
        popularity: 560,
        isBreaking: false,
        isFeatured: false
    },
    {
        title: "Tech Startup Receives Major Investment",
        content: "A Bangladeshi tech startup specializing in agricultural technology has secured $5 million in Series A funding from international investors. The company's innovative mobile app helps farmers optimize crop yields and connect with buyers directly, revolutionizing the agriculture sector.",
        category: "technology",
        district: "gazipur",
        division: "Dhaka",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-11"),
        popularity: 780,
        isBreaking: false,
        isFeatured: true
    },
    {
        title: "New Hospital Opens in Sylhet District",
        content: "A state-of-the-art medical facility opened its doors in Sylhet, bringing advanced healthcare services to the region. The hospital features specialized departments for cardiac care, oncology, and emergency medicine, addressing critical healthcare needs in northern Bangladesh.",
        category: "health",
        district: "sylhet",
        division: "Sylhet",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-10"),
        popularity: 420,
        isBreaking: false,
        isFeatured: false
    },
    {
        title: "University Admission Process Reformed",
        content: "The Ministry of Education announced significant reforms to the university admission process, focusing on merit-based selection and digital evaluation methods. The changes aim to reduce corruption and ensure fair access to higher education for students across the country.",
        category: "education",
        district: "khulna",
        division: "Khulna",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-09"),
        popularity: 630,
        isBreaking: false,
        isFeatured: true
    },
    {
        title: "Major Drug Bust in Chittagong Port",
        content: "Customs officials seized a large quantity of illegal drugs at Chittagong port, valued at approximately $2 million. The operation involved coordination between multiple law enforcement agencies and highlights ongoing efforts to combat drug trafficking through maritime routes.",
        category: "crime",
        district: "chittagong",
        division: "Chittagong",
        image: "https://images.unsplash.com/photo-1591574321359-13b22b7b9d3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-08"),
        popularity: 1100,
        isBreaking: true,
        isFeatured: false
    },
    {
        title: "Renewable Energy Initiative Launched",
        content: "The government launched a major initiative to increase renewable energy capacity by 2030, with plans to install solar panels in rural areas and develop wind farms. The project aims to reduce dependence on fossil fuels and address climate change concerns.",
        category: "technology",
        district: "rajshahi",
        division: "Rajshahi",
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-07"),
        popularity: 520,
        isBreaking: false,
        isFeatured: false
    },
    {
        title: "Flood Warning Issued for Northern Regions",
        content: "Meteorological authorities issued flood warnings for several northern districts due to heavy rainfall in upstream areas. Residents in affected regions have been advised to take precautionary measures and prepare for potential displacement.",
        category: "politics",
        district: "rangpur",
        division: "Rangpur",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        publishedDate: new Date("2024-01-06"),
        popularity: 1500,
        isBreaking: true,
        isFeatured: true
    }
];

module.exports = { mockNewsData };