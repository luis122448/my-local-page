/**
 * Service links in src/contents/posts use placeholders such as
 * "http://${LAN_SERVER_HOST}:8002" so private network addresses are not
 * committed. They are resolved at build time from the environment or from a
 * local .env file (see .env.example). Variables already set in the
 * environment (e.g. Docker build args) take precedence over .env.
 */
try {
  process.loadEnvFile?.(".env");
} catch {
  // No .env file: rely on the environment only
}

export function resolveLanUrl(url?: string): string | undefined {
  if (!url) return url;
  return url.replace(/\$\{(\w+)\}/g, (match, key: string) => process.env[key] ?? match);
}
