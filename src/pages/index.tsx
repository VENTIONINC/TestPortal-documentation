import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const sections = [
  ['What is Test Portal?', 'Learn how scenarios, automated tests, and issues fit together.', '/docs/intro'],
  ['Getting Started', 'Identify the instance, project, and credentials you need.', '/docs/getting-started'],
  ['User Guides', 'Review automated results and manage manual test scenarios.', '/docs/guides'],
  ['Integrations', 'Choose a report format for your testing framework.', '/docs/integrations'],
  ['CLI', 'Convert framework reports and submit them to Test Portal.', '/docs/cli'],
  ['Report Upload API', 'Understand report uploads and integration credentials.', '/docs/api'],
  ['MCP', 'Connect an MCP client to explore your test data.', '/docs/mcp'],
];

export default function Home(): ReactNode {
  return (
    <Layout title="Test management and automated test reporting" description="Manage test scenarios, record manual runs, and investigate automated test results with Test Portal by Vention.">
      <header className="hero portal-hero">
        <div className="container">
          <p className="portal-eyebrow">Test Portal documentation</p>
          <h1>Test management and automated test reporting</h1>
          <p className="hero__subtitle">Test Portal by Vention connects manual test scenarios with results from your automated tests.</p>
          <div className="portal-actions">
            <Link className="button button--primary button--lg" to="/docs/getting-started/first-report">Upload your first report</Link>
            <Link className="button button--secondary button--lg" to="/docs/guides/test-results">Inspect test results</Link>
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
