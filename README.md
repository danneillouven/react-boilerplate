# React Boilerplate

A structure-only React + TypeScript project based on `../../receipt_photobooth/admin-client`, scaffolded with `create-vite` using the `react-ts` template. Uses Vite, strict TypeScript, Tailwind CSS v4, TanStack Router, and the `@/*` import alias.

## Commands

Run from this project directory with Node.js 24+ and npm:

```sh
npm install
npm run dev
npm run build
npm run preview
```

The `/` route lazily loads one sample feature screen. React Query is wired at the app boundary. Axios, Zod, and Zustand are installed for future API contracts and state; no business features, authentication flows, or user interfaces are copied from the reference.

## Structure

```text
src/
  app/
    app.tsx              # Shared providers and router entry
    router.tsx           # Typed route tree
    routes/              # Thin TanStack Router route declarations
  features/
    sample/
      sample-screen.tsx  # Single sample page
  components/
    ui/                  # Shared primitives, when needed
  api/                   # Central API clients and endpoint functions, when needed
  schema/                # Zod HTTP/realtime contracts, when needed
  store/                 # Global Zustand stores, when needed
  index.css              # Tailwind v4 entry
  main.tsx               # React bootstrap
```

Add feature-local folders only when files need them. Shared folders initially contain their `AGENTS.md` instructions. These preserve the reference's architecture guidance with UI design rules removed. Route guidance uses the current feature paths and TanStack lazy-loading API.

Vite environment variables prefixed with `VITE_` are public browser values. Keep secrets on the server and real environment files out of version control.

## Manual verification

Build the project, then run `npm run preview`. Open the printed local URL and confirm `/` displays "Sample page". An unknown path should display "Page not found".
