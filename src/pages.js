export const siteOrigin = 'https://phaselabs.co.za';

// Explicit object URLs work with the existing S3/CloudFront deployment permissions.
// Register each future page here and add its loader in page-components.js.
export const pages = [
  {
    id: 'home', path: '/', entry: 'src/App.jsx',
    title: 'PhaseLabs | A venture studio for technical founders',
    description: 'PhaseLabs is developing a venture desk for technical founders. Explore PhaseBrain, projects in development and Mini Hacks: small tools for real annoyances.',
    ogTitle: 'PhaseLabs — Building got faster. Founding didn’t.',
    ogDescription: 'A venture desk for technical founders. Clearer questions, explicit assumptions and a practical next step. In development.',
  },
  {
    id: 'services', path: '/assets/work-with-us.html', entry: 'src/ServicesPage.jsx',
    title: 'Work with PhaseLabs | API and data integration repairs',
    description: 'PhaseLabs helps small software teams and agencies fix one broken API integration, unreliable data feed or reporting workflow at a time.',
  },
  {
    id: 'cardbuddy', path: '/assets/cardbuddy.html', entry: 'src/CardBuddyPage.jsx',
    title: 'CardBuddy for Android | PhaseLabs',
    description: 'Create and share digital business cards, collect printed cards and join the CardBuddy closed test for Android. Find the user guide and privacy policy.',
  },
  {
    id: 'cardbuddyGuide', path: '/assets/cardbuddy-guide.html', entry: 'src/CardBuddyGuide.jsx',
    title: 'CardBuddy user guide | PhaseLabs',
    description: 'Learn how to create and style CardBuddy cards, share contact QR codes, images and PDFs, use Android home-screen widgets, and back up or restore your cards.',
  },
  {
    id: 'sambane', path: '/assets/sambane.html', entry: 'src/SambanePage.jsx',
    title: 'Sambane | Agentic procurement for farmers · PhaseLabs',
    description: 'AI-powered input sourcing for small-scale farmers. A procurement assistant designed to compare supplier and transport options, with the final decision kept with the farmer. In development.',
    ogTitle: 'Sambane | AI-powered input sourcing',
    ogDescription: 'A procurement assistant in development: understand the need, research inputs, coordinate supplier and logistics quotes, and return a proposal for farmer approval.',
  },
  {
    id: 'trucktime', path: '/assets/trucktime.html', entry: 'src/TruckTimePage.jsx',
    title: 'TruckTime | Follow the flavour · PhaseLabs',
    description: 'Discover the idea behind TruckTime: vendor-confirmed food-truck locations, a PWA-first pilot, and a longer-term street-food ecosystem. Vendor waitlist open; demo uses sample data.',
  },
  {
    id: 'vitalsbar', path: '/assets/vitalsbar.html', entry: 'src/VitalsBarPage.jsx',
    title: 'VitalsBar | Mini Hacks · PhaseLabs',
    description: 'A native Swift and AppKit menu bar utility for macOS. Check disk space, network traffic, battery, memory, and configured API credit and cloud cost monitors at a glance.',
  },
];

export const pagePaths = Object.fromEntries(pages.map(page => [page.id, page.path]));

// Preserve the old selector precedence if a historical URL contains both selectors.
export const legacyRoutes = [
  { key: 'project', value: 'sambane', path: pagePaths.sambane },
  { key: 'guide', value: 'cardbuddy', path: pagePaths.cardbuddyGuide },
];

export function findPage(pathname) {
  return pages.find(page => page.path === pathname) || pages[0];
}

export function legacyRedirect(url) {
  if (!['/', '/index.html'].includes(url.pathname)) return null;
  const route = legacyRoutes.find(item => url.searchParams.get(item.key) === item.value);
  if (!route) return null;
  const params = new URLSearchParams(url.search);
  legacyRoutes.forEach(item => params.delete(item.key));
  const query = params.toString();
  return `${route.path}${query ? `?${query}` : ''}${url.hash}`;
}

// A sitemap at /assets/sitemap.xml is scoped to /assets/. The homepage is linked
// throughout the site and self-canonical, but cannot be listed in that scoped file.
export const sitemapPaths = [...pages.filter(page => page.path.startsWith('/assets/')).map(page => page.path), '/assets/cardbuddy-privacy.html'];
