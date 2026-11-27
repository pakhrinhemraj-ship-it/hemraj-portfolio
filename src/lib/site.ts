const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://pakhrinhemraj-ship-it.github.io/Portfolio";

export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
}

export const canonicalUrl = `${siteUrl}/`;

export const siteOrigin = new URL(siteUrl).origin;
