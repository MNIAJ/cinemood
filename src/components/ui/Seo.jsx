import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'CineMood';
const DEFAULT_DESCRIPTION =
  'CineMood is a mood-based movie discovery app. Find your next watch by how you feel, browse trending and top-rated films, and build a personal watchlist — powered by TMDB.';
const DEFAULT_IMAGE = '/og-image.jpg';

/**
 * Seo
 *
 * Centralizes per-page <title>/meta so every route gets a meaningful,
 * unique title and description instead of a static index.html title.
 * This is a client-side SPA, so these tags help browser tabs, bookmarks,
 * and social link previews — not search-engine crawling that relies on
 * server-rendered HTML.
 */
export default function Seo({ title, description = DEFAULT_DESCRIPTION, image = DEFAULT_IMAGE, noindex = false }) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Discover Movies For Your Mood`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
