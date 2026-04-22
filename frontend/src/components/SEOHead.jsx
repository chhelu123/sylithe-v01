import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Sylithe';
const BASE_URL = 'https://sylithe.com';
const DEFAULT_IMAGE = `${BASE_URL}/favicon.png`;

/**
 * SEOHead — drop into any page for per-page <title>, meta description,
 * canonical URL, Open Graph, and Twitter Card tags.
 *
 * @param {string}  title       — Page title (will be suffixed with " | Sylithe")
 * @param {string}  description — Meta description for the page
 * @param {string}  path        — Route path, e.g. "/about" (used for canonical & OG url)
 * @param {string}  [image]     — OG / Twitter image URL (defaults to favicon)
 */
export default function SEOHead({ title, description, path = '/', image }) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = `${BASE_URL}${path}`;
  const ogImage = image || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
