const env = import.meta.env || {};
export const site = {
  name: env.VITE_APP_NAME,
  url: env.VITE_SITE_URL || globalThis.location?.origin,
  tagline: env.VITE_DESCRIPTION || "Build skills for your next career.",
  support: env.VITE_SUPPORT_EMAIL || "support@careerforge.example",
  privacy: env.VITE_PRIVACY_EMAIL || "privacy@careerforge.example",
  phone: env.VITE_CONTACT_PHONE,
  address: env.VITE_COMPANY_ADDRESS,
  socials: [
    { id: "X", url: env.VITE_SOCIAL_X },
    { id: "LinkedIn", url: env.VITE_SOCIAL_LINKEDIN },
    { id: "Instagram", url: env.VITE_SOCIAL_INSTAGRAM },
  ],
};
