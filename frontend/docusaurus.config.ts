import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const githubOwner = process.env.GITHUB_REPOSITORY_OWNER || '1MuhammadFarhanAslam';
const githubRepo = process.env.GITHUB_REPOSITORY?.split('/')[1] || '1MuhammadFarhanAslam.github.io';
const isUserSite = githubRepo.toLowerCase() === `${githubOwner.toLowerCase()}.github.io`;
const pagesUrl = `https://${githubOwner}.github.io`;
const pagesBaseUrl = isUserSite ? '/' : `/${githubRepo}/`;
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true';
const siteUrl = isGitHubPagesBuild ? pagesUrl : 'http://localhost';
const siteBaseUrl = isGitHubPagesBuild ? pagesBaseUrl : '/';
const githubRepoUrl = `https://github.com/${githubOwner}/${githubRepo}`;
const anchor = (id: string) => `${siteBaseUrl}#${id}`;
const linkedinUrl = 'https://www.linkedin.com/in/muhammad-farhan-aslam/';
const kaggleUrl = 'https://www.kaggle.com/farhanmehar';
const xUrl = 'https://x.com/ImMFarhanAslam';

const config: Config = {
  title: 'Muhammad Farhan Aslam',
  tagline: 'AI/ML Engineer | AI Automation | DevOps | Cloud Architect | GenAI | Agentic AI',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: siteUrl,
  baseUrl: siteBaseUrl,

  organizationName: githubOwner,
  projectName: githubRepo,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'ignore',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${githubRepoUrl}/tree/main/frontend/`,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: `${githubRepoUrl}/tree/main/frontend/`,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Muhammad Farhan Aslam',
      logo: {
        alt: 'Muhammad Farhan Aslam Logo',
        src: 'img/logo.svg',
      },
      items: [
        {href: anchor('about'), label: 'About', position: 'left'},
        {href: anchor('skills'), label: 'Skills', position: 'left'},
        {href: anchor('work'), label: 'Work', position: 'left'},
        {href: anchor('github'), label: 'GitHub', position: 'left'},
        {href: anchor('process'), label: 'Process', position: 'left'},
        {href: anchor('contact'), label: 'Contact', position: 'left'},
        {
          href: githubRepoUrl,
          label: 'Pages Repo',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Portfolio',
          items: [
            {label: 'About', href: anchor('about')},
            {label: 'Skills', href: anchor('skills')},
            {label: 'Work', href: anchor('work')},
            {label: 'GitHub', href: anchor('github')},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'Email', href: 'mailto:hello@yourdomain.com'},
            {label: '🐙 GitHub', href: `https://github.com/${githubOwner}`},
            {label: '💼 LinkedIn', href: linkedinUrl},
            {label: '🐦 X', href: xUrl},
            {label: '📊 Kaggle', href: kaggleUrl},
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} Muhammad Farhan Aslam. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
