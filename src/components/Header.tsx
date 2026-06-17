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
    key: 'posts',
    label: <a href="/posts">Posts</a>,
  },
  {
    key: 'admin',
    label: <a href="/keystatic">Admin UI</a>,
  },
];

const Header: React.FC = () => {
  return (
    <AntHeader style={{ display: 'flex', alignItems: 'center' }}>
      <div className="demo-logo" style={{ color: 'white', marginRight: '2rem', fontWeight: 'bold' }}>
        My Static Blog
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        defaultSelectedKeys={['home']}
        items={items}
        style={{ flex: 1, minWidth: 0 }}
      />
    </AntHeader>
  );
};

export default Header;
