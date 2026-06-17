import React from 'react';
import { List, Typography, Card } from 'antd';

const { Title, Text } = Typography;

interface Post {
  id: string;
  data: {
    title: string;
    summary?: string;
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
      <Card>
        <Text>No posts found. Go to the <a href="/keystatic">Admin UI</a> to create one.</Text>
      </Card>
    );
  }

  return (
    <List
      grid={{ gutter: 16, column: 1 }}
      dataSource={posts}
      renderItem={(post) => (
        <List.Item>
          <Card>
            <Title level={4}><a href={`/${post.id}`}>{post.data.title}</a></Title>
            {post.data.date && <Text type="secondary" style={{ display: 'block', marginBottom: '1rem' }}>{new Date(post.data.date).toLocaleDateString()}</Text>}
            {post.data.summary && <Text>{post.data.summary}</Text>}
          </Card>
        </List.Item>
      )}
    />
  );
}
