import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/book-project/__docusaurus/debug',
    component: ComponentCreator('/book-project/__docusaurus/debug', '4f7'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/config',
    component: ComponentCreator('/book-project/__docusaurus/debug/config', '451'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/content',
    component: ComponentCreator('/book-project/__docusaurus/debug/content', 'd20'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/globalData',
    component: ComponentCreator('/book-project/__docusaurus/debug/globalData', '721'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/metadata',
    component: ComponentCreator('/book-project/__docusaurus/debug/metadata', '521'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/registry',
    component: ComponentCreator('/book-project/__docusaurus/debug/registry', 'e2a'),
    exact: true
  },
  {
    path: '/book-project/__docusaurus/debug/routes',
    component: ComponentCreator('/book-project/__docusaurus/debug/routes', '10f'),
    exact: true
  },
  {
    path: '/book-project/blog',
    component: ComponentCreator('/book-project/blog', '800'),
    exact: true
  },
  {
    path: '/book-project/blog/',
    component: ComponentCreator('/book-project/blog/', 'e8a'),
    exact: true
  },
  {
    path: '/book-project/blog/archive',
    component: ComponentCreator('/book-project/blog/archive', 'fd1'),
    exact: true
  },
  {
    path: '/book-project/docs',
    component: ComponentCreator('/book-project/docs', '3df'),
    routes: [
      {
        path: '/book-project/docs',
        component: ComponentCreator('/book-project/docs', 'f77'),
        routes: [
          {
            path: '/book-project/docs',
            component: ComponentCreator('/book-project/docs', '3d0'),
            routes: [
              {
                path: '/book-project/docs/intro',
                component: ComponentCreator('/book-project/docs/intro', '0ff'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
