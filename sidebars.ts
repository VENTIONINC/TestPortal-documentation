import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

type Items = Array<string | ReturnType<typeof group>>;

const group = (label: string, items: string[]) => ({type: 'category' as const, label, items});

const category = (label: string, id: string, items: Items) => ({
  type: 'category' as const,
  label,
  className: 'sidebar-category-hierarchy',
  link: {type: 'doc' as const, id},
  collapsed: false,
  items,
});

const sidebars: SidebarsConfig = {
  documentation: [
    'intro',
    category('Getting Started', 'getting-started/index', [
      'getting-started/authentication',
      'getting-started/first-report',
    ]),
    category('User Guides', 'guides/index', [
      group('Test reporting & analysis', [
        'guides/dashboard',
        'guides/test-results',
        'guides/test-executions',
        'guides/issues',
        'guides/ai-assisted-workflows',
      ]),
      group('Test Management', [
        'guides/test-scenarios',
        'guides/scenario-organization',
        'guides/manual-test-runs',
        'guides/manual-run-history',
        'guides/scenario-automation-evidence',
      ]),
    ]),
    category('Integrations', 'integrations/index', [
      group('Framework reports', [
        'integrations/playwright',
        'integrations/jest',
        'integrations/cypress',
        'integrations/junit',
        'integrations/vitest',
        'integrations/nunit',
        'integrations/mocha',
        'integrations/pytest',
        'integrations/testng',
      ]),
      'integrations/github-actions',
      'integrations/ctrf',
    ]),
    category('CLI', 'cli/index', [
      'cli/installation',
      'cli/configuration',
      'cli/commands',
    ]),
    category('Report Upload API', 'api/index', [
      'api/authentication',
      'api/report-upload',
    ]),
    category('MCP', 'mcp/index', [
      'mcp/getting-started',
      'mcp/tools',
      'mcp/test-scenarios',
      'mcp/manual-test-runs',
      'mcp/prompts',
    ]),
    'troubleshooting',
  ],
};
export default sidebars;
