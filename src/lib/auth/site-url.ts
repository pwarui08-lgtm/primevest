export function getSiteOrigin(requestOrigin?: string | null) {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (configuredUrl) {
    const url = new URL(configuredUrl);
    if (url.protocol !== "https:" && process.env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_SITE_URL must use HTTPS in production.");
    }
    return url.origin;
  }

  if (process.env.NODE_ENV === "development" && requestOrigin) {
    return new URL(requestOrigin).origin;
  }

  throw new Error("Set NEXT_PUBLIC_SITE_URL to the canonical application origin.");
}
