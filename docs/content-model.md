# Content Model (Draft)

Current phase uses static JSON files in the frontend repository.

## Section

- `id`
- `slug`
- `title`
- `body`
- `status` (`draft|published`)
- `updatedAt`

## Site landing

- `hero.kicker`
- `hero.title`
- `hero.subtitle`
- `highlights[]` with `title` and `description`
- `contacts.email`
- `contacts.city`

## Article

- `id`
- `slug`
- `title`
- `excerpt`
- `body`
- `coverAssetId`
- `tags[]`
- `status`
- `publishedAt`
- `updatedAt`

## Media asset

- `id`
- `fileName`
- `contentType`
- `storagePath`
- `publicUrl`
- `variants[]`
- `createdAt`

## Event

- `id`
- `day`
- `startTime`
- `endTime`
- `title`
- `description`
- `location`
- `updatedAt`
