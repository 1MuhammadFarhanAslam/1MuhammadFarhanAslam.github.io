import type {ReactNode} from 'react';
import {useEffect, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  Bot,
  CalendarDays,
  Cloud,
  Cpu,
  Database,
  ExternalLink,
  Github,
  GitFork,
  Layers3,
  Mail,
  MapPin,
  Rocket,
  ShieldCheck,
  Star,
  TerminalSquare,
  Twitter,
  Workflow,
  Zap,
} from 'lucide-react';

import styles from './index.module.css';

const githubUsername = '1MuhammadFarhanAslam';
const githubProfileUrl = `https://github.com/${githubUsername}`;
const linkedinUrl = 'https://www.linkedin.com/in/muhammad-farhan-aslam';
const kaggleUrl = 'https://www.kaggle.com/farhanmehar';
const xUrl = 'https://x.com/ImMFarhanAslam';

type GitHubProfile = {
  avatar_url: string;
  bio: string | null;
  followers: number;
  following: number;
  html_url: string;
  location: string | null;
  name: string | null;
  public_repos: number;
};

type GitHubRepo = {
  description: string | null;
  fork: boolean;
  forks_count: number;
  html_url: string;
  language: string | null;
  name: string;
  pushed_at: string;
  stargazers_count: number;
};

const capabilities = [
  {
    title: 'AI/ML Engineer',
    icon: Cpu,
    description:
      'Turns messy data and model ideas into systems that can actually be tested, improved, and trusted.',
  },
  {
    title: 'AI Automation',
    icon: Workflow,
    description:
      'Builds workflows that remove repetitive work and still leave room for human review when it matters.',
  },
  {
    title: 'DevOps Engineer',
    icon: TerminalSquare,
    description:
      'Keeps releases boring in the best way with CI/CD, monitoring, and deployment automation.',
  },
  {
    title: 'Cloud Architect',
    icon: Cloud,
    description:
      'Plans cloud systems that are simple to operate, secure enough for real use, and sensible on cost.',
  },
  {
    title: 'GenAI Engineer',
    icon: Bot,
    description:
      'Builds LLM experiences, retrieval flows, and prompt systems that feel useful instead of flashy.',
  },
  {
    title: 'Agentic AI',
    icon: Zap,
    description:
      'Creates multi-step assistants that can reason, route tasks, and stop when a guardrail says to pause.',
  },
];

const highlights = [
  'LLM apps, RAG, and prompt tuning',
  'MLOps, CI/CD, Docker, and deployment automation',
  'AWS / Azure architecture and cloud operations',
  'FastAPI, Streamlit, and hands-on product delivery',
];

const projects = [
  {
    title: 'AI Research Companion',
    eyebrow: 'GenAI + RAG',
    description:
      'A retrieval-powered assistant for documents and knowledge bases that answers in a way people can follow.',
    metrics: ['RAG', 'Embeddings', 'Evaluation'],
  },
  {
    title: 'Automation Control Tower',
    eyebrow: 'AI Automation',
    description:
      'A workflow layer that routes tasks across APIs, webhooks, and internal services without turning into spaghetti.',
    metrics: ['Agents', 'Workflows', 'Guardrails'],
  },
  {
    title: 'Cloud Delivery Platform',
    eyebrow: 'DevOps + Cloud',
    description:
      'An infrastructure blueprint for secure deployments, clear logs, and repeatable releases across environments.',
    metrics: ['CI/CD', 'IaC', 'Monitoring'],
  },
];

const process = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Figure out the real problem, the people behind it, and the constraints before touching the code.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Sketch the system, the model flow, the tool connections, and where failure should safely stop.',
  },
  {
    step: '03',
    title: 'Deliver',
    description:
      'Ship something production-ready with tests, monitoring, and enough documentation that people can own it.',
  },
];

function formatRelativeDate(dateString: string) {
  const now = new Date();
  const date = new Date(dateString);
  const days = Math.max(1, Math.round((now.getTime() - date.getTime()) / 86400000));

  if (days < 30) {
    return `${days} day${days === 1 ? '' : 's'} ago`;
  }

  const months = Math.round(days / 30);
  if (months < 12) {
    return `${months} month${months === 1 ? '' : 's'} ago`;
  }

  const years = Math.round(months / 12);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

function GitHubShowcase(): ReactNode {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        setStatus('loading');

        const [profileResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=12`, {
            signal: controller.signal,
          }),
        ]);

        if (!profileResponse.ok || !reposResponse.ok) {
          throw new Error('GitHub API request failed');
        }

        const profileData = (await profileResponse.json()) as GitHubProfile;
        const repoData = (await reposResponse.json()) as GitHubRepo[];

        setProfile(profileData);
        setRepos(
          repoData
            .filter((repo) => !repo.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6),
        );
        setStatus('ready');
      } catch (error) {
        if (!controller.signal.aborted) {
          setStatus('error');
        }
      }
    }

    void loadGitHubData();

    return () => controller.abort();
  }, []);

  return (
    <section className={styles.section} id="github">
      <div className="container">
        <div className={styles.githubShell}>
          <SectionHeading
            eyebrow="GitHub"
            title="Your live project shelf"
            description="This section pulls in your public GitHub presence so the portfolio and the code stay together instead of drifting apart."
          />

          <div className={styles.githubLayout}>
            <article className={clsx(styles.githubProfileCard, styles.fadeCard)}>
              <div className={styles.githubCardTop}>
                <div>
                  <span className={styles.sectionEyebrow}>Profile</span>
                  <h3 className={styles.githubName}>Muhammad Farhan Aslam</h3>
                </div>
                <Github size={22} />
              </div>

              <p className={styles.githubBio}>
                Agentic AI Engineer, ML Engineer, Certified Data Scientist, and backend-focused builder
                working from Lahore on practical AI systems.
              </p>

              <div className={styles.githubMeta}>
                <span>
                  <MapPin size={15} />
                  Lahore, Punjab, Pakistan
                </span>
                <span>
                  <Github size={15} />
                  @{githubUsername}
                </span>
              </div>

              <div className={styles.githubStats}>
                <div>
                  <strong>{profile?.public_repos ?? '--'}</strong>
                  <span>public repos</span>
                </div>
                <div>
                  <strong>{profile?.followers ?? '--'}</strong>
                  <span>followers</span>
                </div>
                <div>
                  <strong>{profile?.following ?? '--'}</strong>
                  <span>following</span>
                </div>
              </div>

              <div className={styles.githubActions}>
                <Link className="button button--primary button--lg" href={githubProfileUrl}>
                  <Github size={18} />
                  GitHub
                </Link>
                <Link className="button button--secondary button--lg" href={linkedinUrl}>
                  <ExternalLink size={18} />
                  💼 LinkedIn
                </Link>
                <Link className="button button--secondary button--lg" href={xUrl}>
                  <Twitter size={18} />
                  🐦 X
                </Link>
              </div>
            </article>

            <div className={styles.repoGrid}>
              {status === 'loading' &&
                Array.from({length: 6}).map((_, index) => (
                  <article key={`loading-${index}`} className={clsx(styles.repoCard, styles.repoCardLoading)} />
                ))}

              {status === 'ready' &&
                repos.map((repo) => (
                  <article key={repo.name} className={clsx(styles.repoCard, styles.fadeCard)}>
                    <div className={styles.repoHeader}>
                      <h3>{repo.name}</h3>
                      <Link href={repo.html_url} className={styles.repoLink} aria-label={`Open ${repo.name} repository`}>
                        <ExternalLink size={16} />
                      </Link>
                    </div>
                    <p>
                      {repo.description ||
                        'Public GitHub project from Muhammad Farhan Aslam, available to explore live on GitHub.'}
                    </p>
                    <div className={styles.repoMeta}>
                      <span>
                        <Star size={14} />
                        {repo.stargazers_count}
                      </span>
                      <span>
                        <GitFork size={14} />
                        {repo.forks_count}
                      </span>
                      <span>
                        <CalendarDays size={14} />
                        {formatRelativeDate(repo.pushed_at)}
                      </span>
                    </div>
                    <div className={styles.repoFooter}>
                      <span>{repo.language || 'Code'}</span>
                    </div>
                  </article>
                ))}

              {status === 'error' && (
                <article className={clsx(styles.repoFallback, styles.fadeCard)}>
                  <h3>GitHub data could not be loaded right now</h3>
                  <p>
                    The live GitHub section depends on the public GitHub API. Your profile link is still ready,
                    and the repository cards will reappear as soon as the request succeeds again.
                  </p>
                  <div className={styles.githubActions}>
                    <Link className="button button--primary button--lg" href={githubProfileUrl}>
                      <Github size={18} />
                      Open profile
                    </Link>
                    <Link className="button button--secondary button--lg" href={kaggleUrl}>
                      <ExternalLink size={18} />
                      Kaggle
                    </Link>
                  </div>
                </article>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} />
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={clsx(styles.heroCopy, styles.animateRise)}>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>Building useful AI systems</span>
              <span className={styles.badgeSecondary}>Calm, practical, human-made work</span>
            </div>
            <Heading as="h1" className={styles.title}>
              {siteConfig.title}
            </Heading>
            <p className={styles.subtitle}>{siteConfig.tagline}</p>
            <p className={styles.description}>
              I design and ship intelligent platforms across ML, GenAI, cloud, and automation.
              The goal is usually the same: make the hard part feel clear and the finished thing feel dependable.
            </p>
            <div className={styles.buttonRow}>
              <Link className={clsx('button button--primary button--lg', styles.primaryButton)} href="#contact">
                <Mail size={18} />
                Start a conversation
              </Link>
              <Link className={clsx('button button--secondary button--lg', styles.secondaryButton)} href="#github">
                <Github size={18} />
                See GitHub projects
              </Link>
            </div>
            <div className={styles.highlights}>
              {highlights.map((item) => (
                <div key={item} className={styles.highlightItem}>
                  <ShieldCheck size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className={clsx(styles.heroPanel, styles.animateFloat)} aria-label="Profile summary">
            <div className={styles.panelTop}>
              <span className={styles.panelLabel}>Profile</span>
              <span className={styles.panelStatus}>Currently available</span>
            </div>
            <div className={styles.panelName}>Muhammad Farhan Aslam</div>
            <div className={styles.panelRole}>AI/ML Engineer, GenAI Engineer, Cloud Architect</div>
            <p className={styles.panelNote}>
              I like projects where the model, product, and cloud setup all have to work together
              without needing a six-page explanation.
            </p>
            <div className={styles.panelMetrics}>
              <div>
                <strong>6</strong>
                <span>roles I actively blend</span>
              </div>
              <div>
                <strong>End-to-end</strong>
                <span>from idea to deployment</span>
              </div>
              <div>
                <strong>Production-minded</strong>
                <span>automation, logs, reliability</span>
              </div>
            </div>
            <div className={styles.panelStack}>
              <span>Python</span>
              <span>FastAPI</span>
              <span>Docker</span>
              <span>AWS</span>
              <span>LangGraph</span>
              <span>LLMs</span>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className={clsx(styles.sectionHeading, styles.animateSection)}>
      <span className={styles.sectionEyebrow}>{eyebrow}</span>
      <Heading as="h2" className={styles.sectionTitle}>
        {title}
      </Heading>
      <p className={styles.sectionDescription}>{description}</p>
    </div>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="AI Portfolio"
      description="Portfolio website for Muhammad Farhan Aslam, AI/ML Engineer, AI Automation Engineer, DevOps Engineer, Cloud Architect, GenAI Engineer, and Agentic AI builder.">
      <HomepageHeader />
      <main>
        <section className={styles.section} id="about">
          <div className="container">
            <SectionHeading
              eyebrow="About"
              title="I build the systems behind intelligent products"
              description="My work sits at the intersection of models, infrastructure, and product delivery. I like turning complex AI ideas into tools that are dependable, explainable, and easy to adopt."
            />
            <div className={styles.aboutGrid}>
              <div className={clsx(styles.aboutCard, styles.fadeCard)}>
                <Layers3 size={20} />
                <h3>Full-stack delivery mindset</h3>
                <p>
                  From prototype to deployment, I think about data, orchestration, APIs, observability,
                  and user experience as one system.
                </p>
              </div>
              <div className={clsx(styles.aboutCard, styles.fadeCard)}>
                <Database size={20} />
                <h3>Strong data and model foundations</h3>
                <p>
                  I focus on clean inputs, sensible evaluation, and measurable improvement so ML and GenAI
                  features stay useful in production.
                </p>
              </div>
              <div className={clsx(styles.aboutCard, styles.fadeCard)}>
                <Rocket size={20} />
                <h3>Ship fast, keep it stable</h3>
                <p>
                  I like shipping quickly without creating fragility, using automation and well-placed
                  guardrails to keep momentum high.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="Capabilities"
              title="Six lanes, one integrated engineering practice"
              description="These are the areas I combine when building AI products, platform tooling, and cloud-native systems."
            />
            <div className={styles.capabilityGrid}>
              {capabilities.map(({title, icon: Icon, description}) => (
                <article key={title} className={clsx(styles.capabilityCard, styles.fadeCard)}>
                  <div className={styles.capabilityIcon}>
                    <Icon size={22} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="work">
          <div className="container">
            <SectionHeading
              eyebrow="Selected Work"
              title="Portfolio snapshots"
              description="A few example directions that represent the kind of outcomes I like to create for teams and clients."
            />
            <div className={styles.projectGrid}>
              {projects.map((project) => (
                <article key={project.title} className={clsx(styles.projectCard, styles.fadeCard)}>
                  <p className={styles.projectEyebrow}>{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className={styles.metricRow}>
                    {project.metrics.map((metric) => (
                      <span key={metric}>{metric}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GitHubShowcase />

        <section className={styles.section} id="process">
          <div className="container">
            <SectionHeading
              eyebrow="Process"
              title="How I usually work"
              description="A simple flow that keeps expectations clear and keeps technical work aligned with outcomes."
            />
            <div className={styles.processGrid}>
              {process.map((item) => (
                <article key={item.step} className={clsx(styles.processCard, styles.fadeCard)}>
                  <span className={styles.processStep}>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="contact">
          <div className="container">
            <div className={clsx(styles.contactCard, styles.animateSection)}>
              <div>
                <span className={styles.sectionEyebrow}>Contact</span>
                <h2 className={styles.contactTitle}>Ready to turn an AI idea into a real product?</h2>
                <p className={styles.contactText}>
                  If you need help with GenAI, cloud architecture, automation, or production AI systems,
                  let&apos;s talk about the fastest path to something valuable.
                </p>
              </div>
              <div className={styles.contactActions}>
                <Link className="button button--primary button--lg" href={githubProfileUrl}>
                  <Github size={18} />
                  🐙 GitHub
                </Link>
                <Link className="button button--secondary button--lg" href={linkedinUrl}>
                  <ExternalLink size={18} />
                  💼 LinkedIn
                </Link>
                <Link className="button button--secondary button--lg" href={xUrl}>
                  <Twitter size={18} />
                  🐦 X
                </Link>
                <Link className="button button--secondary button--lg" href={kaggleUrl}>
                  <ExternalLink size={18} />
                  📊 Kaggle
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
