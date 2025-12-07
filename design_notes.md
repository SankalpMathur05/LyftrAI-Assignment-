# Design Notes

## Hybrid Scraping Architecture (Static + JS)

**Core Strategy**: The system prioritizes speed by attempting static scraping (`httpx` + `selectolax`) first. It intelligently evaluates the response to determine if JavaScript execution is required.

**Heuristic Decision Matrix**:
1.  **Framework Detection**: Scans for signals of JS frameworks (React, Vue, Angular) in script tags.
2.  **Content Volume Check**: If a framework is detected AND text content is low (< 500 chars), the page is assumed to be JS-dependent.
3.  **Density Threshold**: If text content exceeds 1000 characters, static output is generally deemed sufficient.

*Fallback Logic*: If the static attempt is deemed insufficient based on these heuristics, or if it encounters a critical failure, the pipeline seamlessly transitions to `Playwright` for full browser-based rendering.

## Rendering & Wait Mechanisms

To ensure stability during JS-rendered scraping:

- [x] **Network Consistency**: Waits for the `networkidle` state (max 10s nominal wait).
- [x] **Stabilization Delay**: Enforces a fixed 1-second stabilization buffer after load.
- [x] **Selector Validation**: Actively polls for core structural elements (`main`, `article`, `body`, `[role='main']`) with individual 2-second timeouts to confirm render completion.

## Interaction & Navigation Logic

**Automated Click-Flows**:
-   **Tab Handling**: Auto-detects and engages `[role="tab"]`, `aria-controls` buttons, and generic `.tab` elements.
-   **Content Expansion**: Targets "Load more", "Show more", or "See more" triggers (text or ID/class match).
-   **Pagination**: Identifies and interacts with "Next" links or `[rel="next"]` anchors.

**Scrolling & Depth Control**:
-   **Depth Strategy**: Targets a traversal depth of ≥ 3 actions.
-   **Lazy Load Handling**: Scrolls to bottom, waits 2 seconds, and verifies content growth.
-   **Termination**: Aborts if 2 consecutive scrolls yield no DOM expansion.
-   **Reset On Navigation**: Scraper resets scroll counters upon following a pagination link.

**Safety Limits**:
-   Max Depth: 3 pages/scroll cycles.
-   Stagnation Limit: 2 consecutive empty actions.
-   Global Timeout: 30s page load / 2s per interaction.

## Content Segmentation & Labeling

**Section Extraction Tree**:
1.  **Semantic Priority**: Primary extraction looks for `header`, `nav`, `main`, `section`, `article`, `footer`.
2.  **Heading Grouping**: Falls back to grouping content logically under `h1`-`h3` headers.
3.  **Universal Fallback**: treats `body` as a single section if structure is undefined.

**Metadata Generation**:
-   **Type Inference**: Maps tags (e.g., `nav` → "navigation") or class/ID keywords ("hero", "pricing", "faq") to standardized types.
-   **Label Resolution**:
    1.  First heading text (`h1`-`h6`).
    2.  `aria-label` or `data-label` attributes.
    3.  First 5-7 words of text content (truncated).
    4.  Capitalized tag name (e.g., "Section").

## Content Cleaning & Optimization

**Noise Reduction**:
Pre-parsing cleanup removes non-content DOM elements:
-   **Compliance**: Cookie banners, consent dialogs.
-   **Interstitials**: Popups, modals, overlays.
-   **UI Clutter**: Dialogs, alert banners.

**Data Truncation**:
-   **Limit**: Raw HTML is capped at 5000 characters per section.
-   **Indicator**: The `truncated: true` flag is set when this limit is enforced; otherwise `false`.

## Robust Error Management

The pipeline captures and categorizes failures to maintain system stability:

-   **Validation**: Malformed URLs or unsupported schemes.
-   **Fetch**: Network timeouts, DNS failures, HTTP 4xx/5xx.
-   **Render**: Browser crashes or Playwright execution errors.
-   **Parse**: Selectolax extraction failures or DOM anomalies.

*Debugging*: All error objects include a specific `phase` and descriptive `message`.