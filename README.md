# Stepucha – Wedding Web App

## Structure

```
.
├── frontend/   # React + TypeScript + Vite
├── docs/       # Project documentation, notes, designs
└── README.md
```

A `backend/` folder can be added alongside `frontend/` later.

## Getting started

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173 (dev env)
npm run build      # production build into frontend/dist
npm run build:dev  # dev preview build into frontend/dist
```

## Environments

- `develop` branch → **dev** (Vercel Preview, `noindex`, `DEV` badge)
- `main` branch → **prod** (Vercel Production, `https://stepucha.vercel.app`)

See [`docs/environments.md`](./docs/environments.md) for Vercel configuration, environment variables, and the `develop` → `main` release flow.
