import React from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';

const { Header: AntHeader } = Layout;

const items: MenuProps['items'] = [
  {
    key: 'home',
    label: <a href="/">Home</a>,
  },
  {
    key: 'archives',
    label: <a href="/posts">Archives</a>,
  },
  {
    key: 'galleries',
    label: <a href="https://500px.com" target="_blank" rel="noopener noreferrer">Galleries</a>,
  },
  {
    key: 'about',
    label: <a href="/about">About</a>,
  },
];

const Header: React.FC = () => {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  let selectedKey = 'home';
  if (currentPath.startsWith('/posts')) selectedKey = 'archives';
  if (currentPath.startsWith('/about')) selectedKey = 'about';

  return (
    <AntHeader style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '40px 20px 20px', maxWidth: '720px', margin: '0 auto', width: '100%', height: 'auto', background: 'transparent', lineHeight: 'normal' }}>
      <div className="logo" style={{ fontSize: '28px', fontWeight: 'normal', marginBottom: '20px', paddingLeft: '1rem' }}>
        <a href="/" style={{ color: '#4d4d4d', fontFamily: "'Open Sans', sans-serif" }}>CodeRuse</a>
      </div>
      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={items}
        style={{ width: '100%', justifyContent: 'center', background: 'transparent', borderBottom: 'none', fontSize: '15px' }}
      />
    </AntHeader>
  );
};

export default Header;
