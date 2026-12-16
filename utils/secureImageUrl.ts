export function secureImageUrl(url: string): string {
  const httpOrigin = "http://lpsbe.edusmart-indonesia.com/";
  const httpsOrigin = "https://lpsbe.edusmart-indonesia.com/";

  if (url.startsWith(httpOrigin)) {
    return httpsOrigin + url.slice(httpOrigin.length);
  }

  return url;
}
