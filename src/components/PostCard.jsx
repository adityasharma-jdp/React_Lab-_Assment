import React, { useState } from 'react';
import './PostCard.css';

const userColors = ['#7c3aed', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#6366f1'];

const PostCard = ({ post, index }) => {
  const [expanded, setExpanded] = useState(false);
  const color = userColors[(post.userId - 1) % userColors.length];

  return (
    <article
      className="post-card"
      style={{ '--card-accent': color, animationDelay: `${(index % 10) * 40}ms` }}
    >
      <div className="card-header">
        <div className="card-id">#{post.id}</div>
        <div className="card-user" style={{ background: `${color}22`, color: color, borderColor: `${color}44` }}>
          <span className="user-dot" style={{ background: color }}></span>
          User {post.userId}
        </div>
      </div>

      <h3 className="card-title">{post.title}</h3>

      <p className={`card-body ${expanded ? 'expanded' : ''}`}>{post.body}</p>

      <button className="card-toggle" onClick={() => setExpanded(e => !e)}>
        {expanded ? 'Show less ↑' : 'Read more ↓'}
      </button>

      <div className="card-footer">
        <div className="card-accent-bar" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}></div>
      </div>
    </article>
  );
};

export default PostCard;
