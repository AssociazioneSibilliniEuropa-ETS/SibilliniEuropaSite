# Migration Plan (Draft)

1. Export WordPress data (posts/pages/media links).
2. Normalize and map data to new content model.
3. Convert mapped content into repository JSON files.
4. Copy and optimize media into frontend static assets.
5. Build redirect map from old WP URLs to new Nuxt routes.
6. Validate SEO metadata and sitemap before cutover.
