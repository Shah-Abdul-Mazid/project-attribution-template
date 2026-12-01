export const PROJECT_ATTRIBUTION = {
  projectName: "{{PROJECT_NAME}}",
  siteUrl: "{{SITE_URL}}",
  authorName: "Shah Abdul Mazid",
  authorUrl: "https://shahabdulmazidezan.me",
  githubUrl: "https://github.com/Shah-Abdul-Mazid",
  linkedinUrl: "https://linkedin.com/in/shahabdulmazid",
  publicRoutes: ["/"],
} as const;

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROJECT_ATTRIBUTION.authorName,
    url: PROJECT_ATTRIBUTION.authorUrl,
    sameAs: [
      PROJECT_ATTRIBUTION.githubUrl,
      PROJECT_ATTRIBUTION.linkedinUrl,
    ],
  };
}