# Data Sources & Verification Policy

## Approved Source Categories

- OpenStreetMap (with mandatory `© OpenStreetMap contributors` attribution; do not assume public tile servers allow unlimited production traffic)
- Jharkhand Tourism & Jharkhand government portals
- District administration portals
- Publicly available government geographical datasets
- Properly licensed photographs and 3D assets (CC0 / CC-BY / explicit permission)

## Verification Workflow

1. Identify a legitimate source and record its URL and license in `dataSources`.
2. Extract only verifiable facts (name, coordinates, accessibility, hours, fees).
3. Validate WGS84 latitude (`-90..90`) and longitude (`-180..180`).
4. Save records initially with `verificationStatus: "unverified"` and `publicationStatus: "draft"`.
5. Publish only after review sets `verificationStatus: "verified"`.

## Prohibited Practices

- Never scrape websites in violation of their terms.
- Never invent coordinates, opening hours, entry fees, ratings, visitor counts, or telephone numbers.
- Never publish copyrighted photographs or generic fake 3D models without proper licensing.
