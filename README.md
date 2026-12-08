# Neon React Project

This repository contains a Neon-backed setup focused on enabling and validating **Neon Object Storage** for app uploads.

## What was implemented

- Neon project linking and service setup for Postgres + Object Storage
- Bucket configuration for `uploads` via `neon.ts`
- Environment pull into local env files through Neon CLI deploy flow
- A minimal Files SDK proof script that uploads, lists, and reads back a text file

## Neon Object Storage setup workflow

1. Install Neon CLI:

```bash
npm install -g neon@latest
```

2. Initialize Neon in this repo:

```bash
neon init -y --project-id red-term-68850620 --branch production --services postgres,object-storage
```

3. Ensure bucket config exists, then deploy:

```bash
neon config add bucket uploads
neon deploy
```

> If `uploads` is already declared in `neon.ts`, `neon config add bucket uploads` is not needed.

4. Run proof script with Neon environment injection:

```bash
npx neon-env run -- node .\scripts\neon-object-storage-proof.mjs
```

## Proof script location

- `scripts/neon-object-storage-proof.mjs`

The script validates object storage by:

1. Uploading a small text object
2. Listing objects under the `proof/` prefix
3. Downloading the uploaded object and printing its contents
