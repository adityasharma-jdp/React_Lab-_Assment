# DataSphere — React API Explorer

A production-grade React app that fetches data from a public API, displays it with a polished UI, and supports filtering, searching, sorting, and pagination.

## Features

- **Live API Fetch** — Fetches 100 posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts)
- **Animated Loader** — Displays a full-screen loader while data is being fetched
- **Search** — Real-time search across post titles and body text
- **Filter by User** — Filter posts by any of the 10 users
- **Sort** — Sort by title (A→Z, Z→A) or by ID (asc/desc)
- **Active Filter Tags** — See and remove active filters at a glance
- **Load More Pagination** — Posts load in batches of 12
- **Expand/Collapse** — Expand any post card to read the full body
- **Error Handling** — Friendly error state with retry button
- **Responsive Design** — Works seamlessly on mobile and desktop

## Getting Started

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The app will run at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Loader.jsx        # Full-screen animated loader
│   ├── Loader.css
│   ├── FilterBar.jsx     # Search, filter, sort controls
│   ├── FilterBar.css
│   ├── PostCard.jsx      # Individual post card component
│   └── PostCard.css
├── App.js                # Main app with data fetching & state
├── App.css               # App-level styles & layout
├── index.js              # React entry point
└── index.css             # Global CSS variables & resets
```

## API Used

**JSONPlaceholder** — `https://jsonplaceholder.typicode.com/posts`

A free fake REST API for testing and prototyping.

## Tech Stack

- **React 18** — UI library
- **CSS3** — Animations, transitions, CSS variables
- **Fetch API** — Native HTTP requests (no axios needed)
- **Google Fonts** — Syne (display) + DM Sans (body)
