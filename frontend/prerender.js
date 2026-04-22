import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import express from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 4173;
const DIST_DIR = path.resolve(__dirname, 'dist');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');

// 1. Start a static server for the dist folder
const app = express();
app.use(express.static(DIST_DIR));
const server = app.listen(PORT, async () => {
  console.log(`[prerender] Server running on http://localhost:${PORT}`);
  
  try {
    // 2. Read sitemap to find all routes
    if (!fs.existsSync(SITEMAP_PATH)) {
      throw new Error(`Sitemap not found at ${SITEMAP_PATH}. Make sure it is copied to dist/`);
    }
    const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf-8');
    
    // Extract unique pathnames from sitemap URLs
    // (e.g., <loc>https://sylithe.com/about</loc> -> /about)
    const urlMatches = [...sitemapContent.matchAll(/<loc>(.*?)<\/loc>/g)];
    const routes = urlMatches.map(match => {
      const fullUrl = new URL(match[1]);
      return fullUrl.pathname;
    });

    console.log(`[prerender] Found ${routes.length} routes to prerender.`);

    // 3. Launch headless browser
    const executablePath = await chromium.executablePath();
    const browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath,
      headless: chromium.headless,
    });
    const page = await browser.newPage();

    // 4. Visit each route and capture HTML
    for (const route of routes) {
      console.log(`[prerender] Rendering page: ${route}`);
      const url = `http://localhost:${PORT}${route}`;
      
      // Wait for network to be idle to ensure JS has executed and data is loaded
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      
      // Wait an extra second just in case there are quick animations or helmet updates
      await new Promise(r => setTimeout(r, 1000));

      // Extract the fully rendered HTML (includes all dynamically injected <SEOHead> tags!)
      const html = await page.evaluate(() => {
        return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      });

      // 5. Save the generated HTML
      // e.g., if route is '/about', save to 'dist/about/index.html'
      // if route is '/', save to 'dist/index.html'
      let filePath;
      if (route === '/' || route === '') {
        filePath = path.join(DIST_DIR, 'index.html');
      } else {
        const routeDir = path.join(DIST_DIR, route.substring(1));
        if (!fs.existsSync(routeDir)) {
          fs.mkdirSync(routeDir, { recursive: true });
        }
        filePath = path.join(routeDir, 'index.html');
      }

      fs.writeFileSync(filePath, html);
      console.log(`[prerender] Saved to ${filePath}`);
    }

    await browser.close();
    server.close();
    console.log('[prerender] All pages prerendered successfully!');
    process.exit(0);

  } catch (error) {
    console.error('[prerender] Error during prerendering:', error);
    server.close();
    process.exit(1);
  }
});
