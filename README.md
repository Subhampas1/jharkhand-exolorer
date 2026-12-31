# Jharkhand 3D Explorer

**Phase 1 — Foundation (Completed)**

A free-tier geographical tourism platform for Jharkhand, India, built with React 19, TypeScript, Tailwind CSS v4, and Firebase Spark (Authentication, Cloud Firestore, and static Firebase Hosting). Pilot districts: **Ranchi**, **Deoghar**, and **East Singhbhum** (architecture supports all 24 districts).

## Current Phase Status

See [`PROJECT_PROGRESS.md`](PROJECT_PROGRESS.md) for completed Phase 1 milestones and Phases 2–9 roadmap.

## Quick Start

```bash
npm install
npm run lint
npm run lint:rules
npm run build
npm run dev
```

## Deploy on Vercel (via GitHub)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import your GitHub repository.
3. Vercel automatically detects Vite and reads `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`, and SPA rewrites so routes like `/explore`, `/destinations/:slug`, `/districts`, and `/plan` work on direct load and refresh).
4. Click **Deploy**. No environment variables are required for the public explorer.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database Design](docs/DATABASE.md)
- [Firebase Setup & Spark Hosting](docs/FIREBASE_SETUP.md)
- [Security Model](docs/SECURITY.md)
- [Data Sources & Verification Policy](docs/DATA_SOURCES.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Security Specification (Dirty Dozen)](security_spec.md)
