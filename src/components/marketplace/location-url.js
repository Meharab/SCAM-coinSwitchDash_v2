const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function normalizeMarketplacePublicUrl(url = "") {
  if (!url) return "";

  if (url.startsWith("/marketplace/")) {
    return url;
  }

  if (url.startsWith("/a/")) {
    return `/marketplace${url}`;
  }

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.pathname.startsWith("/a/")) {
      parsedUrl.pathname = `/marketplace${parsedUrl.pathname}`;
      return parsedUrl.toString();
    }
  } catch {
    return url;
  }

  return url;
}

export function getLocationPublicUrl(location = {}) {
  if (location.public_url) {
    return normalizeMarketplacePublicUrl(location.public_url);
  }

  const publicId = location.public_id || location.publicId || location.id;
  const seoSlug =
    location.seo_slug ||
    slugify(
      [
        location.business_name || location.name,
        location.city || location.location,
        location.address_one,
      ]
        .filter(Boolean)
        .join(" "),
    );

  return `/marketplace/a/${seoSlug || "location"}-${publicId}`;
}
