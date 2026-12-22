// Writes src/data/lastmod.json: last git commit date (YYYY-MM-DD) of the source of every sitemap page.
// Runs before each build. On a shallow clone (CI) git dates are wrong, so the committed file is kept as is.
import { execSync } from 'node:child_process';
import { readdirSync, writeFileSync, existsSync } from 'node:fs';

const git = (args) => { try { return execSync(`git ${args}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
if (git('rev-parse --is-shallow-repository') !== 'false') { console.log('lastmod: shallow or no git – keeping src/data/lastmod.json'); process.exit(0); }
const date = (...paths) => paths.map((p) => git(`log -1 --format=%cs -- "${p}"`)).filter(Boolean).sort().pop() || '';

const out = {};
const pages = { '/': 'src/pages/index.astro', '/about-us/': 'src/pages/about-us.astro', '/services/': 'src/pages/services.astro',
  '/contact/': 'src/pages/contact.astro', '/privacy-policy/': 'src/pages/privacy-policy.astro', '/terms/': 'src/pages/terms.astro' };
for (const [u, f] of Object.entries(pages)) out[u] = date(f);
out.services = date('src/data/services.ts', 'src/pages/[service].astro');
const dir = 'src/content/projects';
for (const slug of readdirSync(dir)) if (existsSync(`${dir}/${slug}/index.md`)) out[`/featured-projects/${slug}/`] = date(`${dir}/${slug}`, "src/pages/featured-projects/[slug].astro");
out.projects = date(dir);
const bdir = 'src/content/blog';
if (existsSync(bdir)) for (const slug of readdirSync(bdir)) if (existsSync(`${bdir}/${slug}/index.md`)) out[`/blog/${slug}/`] = date(`${bdir}/${slug}`, 'src/pages/blog/[slug].astro');
out.blog = existsSync(bdir) ? date(bdir, 'src/pages/blog/[...index].astro') : '';
out['/portfolio/'] = date('src/pages/portfolio.astro', dir);
writeFileSync('src/data/lastmod.json', JSON.stringify(out, null, 1) + '\n');
console.log(`lastmod: ${Object.keys(out).length} dates written`);
