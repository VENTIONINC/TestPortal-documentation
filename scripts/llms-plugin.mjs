import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {expectedExports} from './llms.mjs';

export default function llmsPlugin() {
  let versions;
  return {
    name: 'approved-public-llms',
    async allContentLoaded({allContent}) {
      versions = allContent['docusaurus-plugin-content-docs'].default.loadedVersions;
    },
    async postBuild({outDir, siteConfig}) {
      const manifest = JSON.parse(await readFile('public-content.json', 'utf8'));
      if (versions.length !== 1) throw new Error('LLM exports require a reviewed single-version setup');
      const outputs = await expectedExports(versions.flatMap(v => v.docs), siteConfig, manifest);
      for (const [path, text] of outputs) {
        const destination = join(outDir, path);
        await mkdir(dirname(destination), {recursive: true});
        await writeFile(destination, text);
      }
      // GitHub Pages serves extensionless paths from .html files. Also keep
      // directory-style bookmarks working on hosts that append a slash.
      for (const {from, to} of manifest.redirects ?? []) {
        const target = new URL(siteConfig.baseUrl + to.slice(1), siteConfig.url).pathname;
        const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Page moved</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
</head><body><a href="${target}">Continue to the current page</a></body></html>
`;
        const oldPath = join(outDir, from.slice(1));
        await mkdir(oldPath, {recursive: true});
        await writeFile(oldPath + '.html', html, {flag: 'wx'});
        await writeFile(join(oldPath, 'index.html'), html, {flag: 'wx'});
      }
      console.log(`Generated ${manifest.docs.length} approved Markdown exports, compatibility links and both LLM files.`);
    },
  };
}
