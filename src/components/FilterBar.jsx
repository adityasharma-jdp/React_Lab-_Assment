import React from 'react';
import './FilterBar.css';

const FilterBar = ({ search, onSearch, selectedCategory, onCategoryChange, categories, sortBy, onSortChange, resultCount }) => {
  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="search-wrapper">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search posts..."
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => onSearch('')} title="Clear">✕</button>
          )}
        </div>

        <div className="filter-controls">
          <div className="select-wrapper">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 6h18M7 12h10M11 18h2"/>
            </svg>
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={e => onCategoryChange(e.target.value)}
            >
              <option value="all">All Users</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>User {cat}</option>
              ))}
            </select>
          </div>

          <div className="select-wrapper">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/>
            </svg>
            <select
              className="filter-select"
              value={sortBy}
              onChange={e => onSortChange(e.target.value)}
            >
              <option value="default">Default Order</option>
              <option value="title-asc">Title A→Z</option>
              <option value="title-desc">Title Z→A</option>
              <option value="id-asc">ID Ascending</option>
              <option value="id-desc">ID Descending</option>
            </select>
          </div>
        </div>
      </div>

      <div className="filter-meta">
        <span className="result-count">
          <span className="count-number">{resultCount}</span> posts found
        </span>
        {(search || selectedCategory !== 'all') && (
          <div className="active-filters">
            {search && <span className="filter-tag">"{search}" <button onClick={() => onSearch('')}>✕</button></span>}
            {selectedCategory !== 'all' && <span className="filter-tag">User {selectedCategory} <button onClick={() => onCategoryChange('all')}>✕</button></span>}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
