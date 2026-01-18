# PH Newspaper - Online News Platform

A modern, responsive news platform for Bangladesh built with Next.js, featuring both traditional news feeds and an innovative interactive map-based interface.

## 🌟 Features

- **Responsive Design**: Works seamlessly across all devices
- **Interactive Map Interface**: Explore news by district with the "Sara Desh" feature
- **Real-time News Feed**: Latest, breaking, and featured news sections
- **Category-based Navigation**: Organized news by topics (Politics, Sports, Business, etc.)
- **Advanced Filtering**: Sort by date or popularity, filter by category
- **District-based News**: Location-specific news aggregation
- **News Detail Pages**: Comprehensive article views with related content
- **Modern UI/UX**: Clean, intuitive interface with smooth interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: JavaScript (no TypeScript)
- **Database**: MongoDB with native Node.js driver (no Mongoose)
- **Styling**: Tailwind CSS
- **Maps**: Leaflet with OpenStreetMap
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ph-newspaper
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Configure environment variables:
```env
MONGODB_URI=your_mongodb_connection_string
```

5. Seed the database with sample data:
```bash
node seed-data.js
```

6. Run the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── news/
│   ├── news/
│   │   ├── [category]/
│   │   └── [category]/[id]/
│   ├── saradesh/
│   │   └── [district]/
│   ├── layout.js
│   └── page.js
├── components/
│   ├── Map/
│   ├── News/
│   └── Navbar.jsx
├── lib/
│   └── db-utils.js
├── public/
└── seed-data.js
```

## 🗺️ Key Pages

- **Home** (`/`): Main dashboard with breaking news, featured headlines, and latest news
- **News** (`/news`): Aggregated news feed
- **Category News** (`/news/[category]`): News filtered by category
- **News Detail** (`/news/[category]/[id]`): Detailed view of a specific article
- **Sara Desh** (`/saradesh`): Interactive map interface to explore news by district
- **District Detail** (`/saradesh/[district]`): News specific to a district

## 🗃️ Database Schema

### News Collection
```javascript
{
  _id: ObjectId,
  title: String,
  content: String,
  category: String,
  publishedDate: Date,
  isBreaking: Boolean,
  isFeatured: Boolean,
  district: String,
  image: String,
  popularity: Number
}
```

## 🔌 API Routes

All API routes are located under `/app/api/news/route.js` and accept query parameters:

- `GET /api/news`: Get news with optional filters
  - Query parameters: `category`, `district`, `isBreaking`, `isFeatured`, `sort`, `limit`, `groupBy`
- `PATCH /api/news`: Update news item (used for incrementing popularity)

## 🧭 Navigation

- **Navbar**: Access all major sections from the top navigation bar
- **Sara Desh**: Click on the "Sara Desh" link to access the map interface
- **District Selection**: Either click on map markers or use the district list
- **Category Browsing**: Navigate directly to specific news categories
- **Search**: Search functionality available on the Sara Desh page

## 🗺️ Sara Desh Feature

The "Sara Desh" feature provides an innovative way to explore news through an interactive map:

- **Visual Indicators**: Red markers for districts with news, gray for districts without
- **District Search**: Quickly find districts using the search bar
- **Detailed Views**: Click markers for previews or navigate to full district pages
- **Statistics**: Visual breakdown of news by category per district
- **Filtering**: Filter news by category and sort by date or popularity

## 📊 Responsive Design

The application is fully responsive and adapts to different screen sizes:

- **Mobile**: Collapsible navigation, stacked content, touch-friendly elements
- **Tablet**: Optimized grid layouts, readable typography
- **Desktop**: Full feature access, advanced layout options

## 🚀 Deployment

### Vercel

The application is configured for easy deployment on Vercel:

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Environment Variables for Production

- `MONGODB_URI`: Production MongoDB connection string
- Other variables as needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please open an issue in the GitHub repository.

---

Built with ❤️ for the people of Bangladesh