# CareerForge Lavender edition
Run npm ci then npm run dev. Build with npm run build. Deploy dist at the domain root with an SPA fallback to index.html.

Change VITE_APP_NAME in .env. Replace the sample contact addresses, domain, robots and sitemap before publishing. Review legal copy and illustrative quotes before launch.

src/App.tsx contains explicit lazy routes. Edit markup directly in src/pages/public, auth, onboarding and dashboard. Styles are in src/styles/custom.css. The local photos use a 3 by 3 sheet in public/people.webp. To change individual images use src/components/Photo.tsx.

Paste a public Google Web client ID in googleClientId in src/main.tsx. Register your development and production origins with Google. With an empty ID both auth pages show a disabled preview. With an ID the Google widget loads. Implement onSuccess in src/components/GoogleButton.tsx to send the credential to your backend for verification and session creation. Never put a client secret in the frontend.

This is UI only. Forms use method="dialog" and noValidate to avoid accidental submissions. Replace the dialog method and wire submit handlers when implementing the backend. Onboarding links only navigate. No entries persist. Dashboard metrics are examples and routes are public.

The 40 pages use Bootstrap 5, React Bootstrap, Lucide icons and Motion. Edit the global palette and layout in src/styles/custom.css. The hero illustration is public/ascent.png. Card artwork is a four-part sheet in public/disciplines.png. The sign-up confirmation field is named confirm. Visibility buttons only change the display. Handle password matching, account creation and consent in your backend. The HTML preloader is in index.html. The .env file contains the public brand name.
