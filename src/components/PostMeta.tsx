import React from 'react';

// define the props interface for the post meta component
interface PostMetaProps {
  date?: string | Date;
  categories?: string[];
  keywords?: string[];
}

export default function PostMeta({ date, categories, keywords }: PostMetaProps) {
  // format the post date to a localized readable format
  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return (
    // container for the metadata section aligned side-by-side using flexbox
    <div className="post-detail-meta">
      {/* date section displayed on the left side */}
      <div className="post-detail-date">
        {formattedDate}
      </div>

      {/* metadata info section containing categories and tags on the right side */}
      <div className="post-detail-info">
        {/* categories display section */}
        {categories && categories.length > 0 && (
          <div className="post-detail-categories">
            <i className="fa fa-folder meta-icon" />
            {categories.map((cat, i) => (
              <span key={cat}>
                <a href={`/categories/${cat}`} className="post-detail-category-link">
                  {cat}
                </a>
                {/* separator for categories path hierarchy */}
                {i < categories.length - 1 ? ' > ' : ''}
              </span>
            ))}
          </div>
        )}

        {/* tags display section */}
        {keywords && keywords.length > 0 && (
          <div className="post-detail-tags">
            <i className="fa fa-tag meta-icon" />
            {keywords.map((tag, i) => (
              <span key={tag}>
                <a href={`/tags/${tag}`} className="post-detail-tag-link">
                  #{tag}
                </a>
                {/* separator for list of tags */}
                {i < keywords.length - 1 ? ' / ' : ''}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
