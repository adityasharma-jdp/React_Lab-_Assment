import React, { useState, useEffect, useMemo } from 'react';
import Loader from './components/Loader';
import FilterBar from './components/FilterBar';
import PostCard from './components/PostCard';
import './App.css';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  const POSTS_PER_PAGE = 12;

  // Fetch data on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        // Small delay to show loader animation (remove in production if unwanted)
        await new Promise(r => setTimeout(r, 1200));
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Unique user IDs for filter categories
  const categories = useMemo(() => {
    const ids = [...new Set(posts.map(p => p.userId))].sort((a, b) => a - b);
    return ids;
  }, [posts]);

  // Filtered and sorted posts
  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // Filter by user
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.userId === Number(selectedCategory));
    }

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        p => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'title-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'id-asc':
        result.sort((a, b) => a.id - b.id);
        break;
      case 'id-desc':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return result;
  }, [posts, search, selectedCategory, sortBy]);

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [search, selectedCategory, sortBy]);

  const paginatedPosts = filteredPosts.slice(0, page * POSTS_PER_PAGE);
  const hasMore = paginatedPosts.length < filteredPosts.length;

  const handleRefresh = () => {
    setPosts([]);
    setLoading(true);
    setError(null);
    setSearch('');
    setSelectedCategory('all');
    setSortBy('default');
    setPage(1);
    fetch(API_URL)
      .then(r => r.json())
      .then(data => { setPosts(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  };

  return (
    <div className="app">
      {loading && <Loader />}

      {/* Background mesh */}
      <div className="bg-mesh" aria-hidden="true">
        <div className="mesh-orb orb-1"></div>
        <div className="mesh-orb orb-2"></div>
        <div className="mesh-orb orb-3"></div>
      </div>

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="header-badge">Live API Data</div>
          <h1 className="app-title">
            Data<span className="title-accent">Sphere</span>
          </h1>
          <p className="app-subtitle">
            Explore, filter & search posts fetched from JSONPlaceholder API
          </p>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-value">{posts.length}</span>
              <span className="stat-label">Total Posts</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-value">{categories.length}</span>
              <span className="stat-label">Users</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-value">{filteredPosts.length}</span>
              <span className="stat-label">Filtered</span>
            </div>
          </div>
        </header>

        {/* Error State */}
        {error && !loading && (
          <div className="error-state">
            <div className="error-icon">⚠</div>
            <h3>Failed to load data</h3>
            <p>{error}</p>
            <button className="btn-retry" onClick={handleRefresh}>Try Again</button>
          </div>
        )}

        {/* Main Content */}
        {!loading && !error && (
          <>
            <FilterBar
              search={search}
              onSearch={setSearch}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categories={categories}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={filteredPosts.length}
            />

            {filteredPosts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>No posts found</h3>
                <p>Try adjusting your search or filters</p>
                <button className="btn-reset" onClick={() => { setSearch(''); setSelectedCategory('all'); }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="posts-grid">
                  {paginatedPosts.map((post, index) => (
                    <PostCard key={post.id} post={post} index={index} />
                  ))}
                </div>

                {hasMore && (
                  <div className="load-more-wrapper">
                    <button className="btn-load-more" onClick={() => setPage(p => p + 1)}>
                      Load More
                      <span className="load-more-count">
                        +{Math.min(POSTS_PER_PAGE, filteredPosts.length - paginatedPosts.length)} posts
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React · Data from <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">JSONPlaceholder</a></p>
      </footer>
    </div>
  );
}

export default App;
