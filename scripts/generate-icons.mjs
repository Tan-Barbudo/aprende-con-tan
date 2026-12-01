import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

if (!existsSync('public/logo.jpg')) throw new Error('No se encontró el logo original');
for (const size of [192, 512]) {
  execFileSync('convert', ['public/logo.jpg', '-auto-orient', '-resize', size + 'x' + size, '-background', '#121212', '-gravity', 'center', '-extent', size + 'x' + size, 'public/icon-' + size + '.png'], { stdio: 'inherit' });
}

// Generate the sitemap for the repository actually being deployed.
import { writeFileSync } from 'node:fs';
const repository = process.env.ACADEMY_REPOSITORY || process.env.GITHUB_REPOSITORY?.split('/')[1] || 'New-Curso-Globoflexia-Junio';
writeFileSync('public/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://tan-barbudo.github.io/' + repository + '/</loc></url></urlset>\n'.replaceAll('\n','\n'));

// Preserve the original artwork; generate a smaller display derivative at build time.
execFileSync('convert', ['public/tan-con-globos.png', '-auto-orient', '-resize', '640x640>', '-quality', '85', 'public/tan-con-globos-optimized.webp'], { stdio: 'inherit' });

await import('./generate-catalog.mjs');
