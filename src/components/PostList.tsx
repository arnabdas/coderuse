import React from 'react';
import { Typography, Card } from 'antd'; // kept if needed elsewhere, though mostly using CSS now

const { Title, Text } = Typography;

interface Post {
  id: string;
  data: {
    title: string;
    summary?: string;
    categories?: string[];
    keywords?: string[];
    image?: string;
    date?: string | Date;
  };
}

interface PostListProps {
  posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div style={{ padding: '2rem' }}>
        <p>No posts found. Go to the <a href="/keystatic">Admin UI</a> to create one.</p>
      </div>
    );
  }

  return (
    <div className="custom-timeline">
      {posts.map(post => (
        <div className="timeline-item" key={post.id}>
          <div className="post-date">
            {post.data.date ? new Date(post.data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
          </div>
          <div className="post-desc">
            <h2 className="post-title" style={{ marginTop: 0, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.2em' }}>
              <a href={`/${post.id}`}>{post.data.title}</a>
            </h2>
            {post.data.summary && <div className="post-content">{post.data.summary}</div>}
            
            <div className="post-meta" style={{ marginTop: '1em', textAlign: 'right', fontSize: '0.85em', color: '#999' }}>
              {post.data.categories && post.data.categories.length > 0 && (
                <div className="post-categories" style={{ marginBottom: '0.5em' }}>
                  <i className="fa fa-folder" style={{ marginRight: '6px' }}></i>
                  {post.data.categories.map((cat, i) => (
                    <span key={cat}>
                      <a href={`/categories/${cat}`} style={{ color: '#999' }}>{cat}</a>
                      {i < post.data.categories!.length - 1 ? ' > ' : ''}
                    </span>
                  ))}
                </div>
              )}
              
              {post.data.keywords && post.data.keywords.length > 0 && (
                <div className="post-tags">
                  <i className="fa fa-tag" style={{ marginRight: '6px' }}></i>
                  {post.data.keywords.map((tag, i) => (
                    <span key={tag}>
                      <a href={`/tags/${tag}`} style={{ color: '#999' }}>#{tag}</a>
                      {i < post.data.keywords!.length - 1 ? ' / ' : ''}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
