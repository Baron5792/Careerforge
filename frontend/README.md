# CareerForge dark edition
Run npm ci then npm run dev. Build with npm run build. Deploy dist at the domain root with an SPA fallback to index.html.

Change VITE_APP_NAME in .env. Replace the sample contact addresses, domain, robots and sitemap before publishing. Review legal copy and illustrative quotes before launch.

src/App.tsx contains explicit lazy routes. Edit markup directly in src/pages/public, auth, onboarding and dashboard. Styles are in src/styles/custom.css. The local photos use a 3 by 3 sheet in public/people.webp. To change individual images use src/components/Photo.tsx.

Paste a public Google Web client ID in googleClientId in src/main.tsx. Register your development and production origins with Google. With an empty ID both auth pages show a disabled preview. With an ID the Google widget loads. Implement onSuccess in src/components/GoogleButton.tsx to send the credential to your backend for verification and session creation. Never put a client secret in the frontend.

This is UI only. Forms use method="dialog" and noValidate to avoid accidental submissions. Replace the dialog method and wire submit handlers when implementing the backend. Onboarding links only navigate. No entries persist. Dashboard metrics are examples and routes are public.

## Edition updates
The 41 routes are declared explicitly in src/App.tsx. Homepage content is in src/pages/public/Home.tsx. The supplied stylesheet lives in src/styles/primitives.css and is imported by custom.css. Use container-x for page width, card-x for content panels, nav-pill for the header and icon-tile for icon holders.

Edit the initial refresh screen in index.html. Route changes use src/components/RouteLoader.tsx. The comparison, dashboard and transition examples are illustrative. Discovery uses expandable suggestions. The UI does not calculate scores or save progress.
