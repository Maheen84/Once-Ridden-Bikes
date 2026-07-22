import React from 'react';

/**
 * Thin attribution strip rendered directly above the <Footer> on every page.
 *
 * Background: the same warm cream as the page (#F5F1EA) with a single
 * 1px border-top separator — visually distinct but not heavy.
 *
 * Text color: muted charcoal for "Designed & Developed by"
 * Link color:  denim blue #2E4A62 — high contrast on cream background
 *              (WCAG contrast ratio ~7.4:1 against #F5F1EA ✓)
 */
export default function AttributionBanner() {
  return (
    <div className="attribution-banner">
      <span className="attribution-label">Designed &amp; Developed by </span>
      <a
        href="mailto:biztechresourceanalyst@gmail.com"
        className="attribution-link"
      >
        BizTech Resource Analyst
      </a>
    </div>
  );
}
