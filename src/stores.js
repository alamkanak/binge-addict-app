// Download links are public build-time settings. An unset store simply has no button.
export function storeLinks(env) {
  const links = [];
  for (const [id, variable, host] of [
    ['apple', 'APP_STORE_URL', 'apps.apple.com'],
    ['google', 'GOOGLE_PLAY_URL', 'play.google.com'],
  ]) {
    const value = env[variable]?.trim();
    if (!value) continue;
    const url = URL.canParse(value) ? new URL(value) : null;
    if (!url || url.protocol !== 'https:' || url.hostname !== host || url.username || url.password) {
      throw new Error(variable + ' must be an HTTPS listing URL on ' + host);
    }
    links.push({ id, href: url.href });
  }
  return links;
}
