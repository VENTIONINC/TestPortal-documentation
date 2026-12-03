import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const sections = [
  ['What is Test Portal?', 'Learn how scenarios, automated tests, and issues fit together.', '/docs/intro'],
  ['Getting Started', 'Join an existing instance or set up your own.', '/docs/getting-started'],
  ['User Guides', 'Review automated results and manage manual test scenarios.', '/docs/guides'],
  ['Integrations', 'Choose a report format for your testing framework.', '/docs/integrations'],
  ['CLI', 'Convert framework reports and submit them to Test Portal.', '/docs/cli'],
  ['Report Upload API', 'Understand report uploads and integration credentials.', '/docs/api'],
  ['MCP', 'Connect an MCP client to explore your test data.', '/docs/mcp'],
];

export default function Home(): ReactNode {
  return (
    <Layout title="Test Portal by Vention | Test management and reporting" description="Test Portal by Vention is an open-source platform for test management and automated test reporting. Track quality trends and investigate failures in your own environment.">
      <header className="hero portal-hero">
        <div className="container">
          <p className="portal-eyebrow">Documentation</p>
          <h1>Test Portal by Vention</h1>
          <p className="hero__subtitle">Manage manual test scenarios, track trends in automated test results, and investigate recurring failures.</p>
          <p>Free to self-host and open source under Apache 2.0. <Link href="https://github.com/VENTIONINC/TestPortal-client#testportal-ecosystem">Explore the project on GitHub</Link>.</p>
          <div className="portal-actions">
            <Link className="button button--primary button--lg" to="/docs/getting-started">Get started</Link>
            <Link className="button button--secondary button--lg" to="/docs/guides/dashboard">Explore the Dashboard</Link>
            <Link className="button button--secondary button--lg" to="/docs/guides/manual-test-runs">Run a Test Scenario manually</Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <h2>Find your next step</h2>
        <div className="portal-grid">
          {sections.map(([title, description, to]) => (
            <article className="card padding--lg" key={to}>
              <h3><Link to={to}>{title}</Link></h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
