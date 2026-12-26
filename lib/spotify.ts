export const SPOTIFY_CALLBACK_PATH = '/api/auth/callback/spotify'
export const SPOTIFY_STATE_COOKIE = 'spotify_oauth_state'
export const SPOTIFY_ACCESS_COOKIE = 'spotify_access_token'
export const SPOTIFY_REFRESH_COOKIE = 'spotify_refresh_token'
export const SPOTIFY_SCOPES = ['playlist-read-private', 'playlist-read-collaborative', 'user-library-read']

// Spotify only accepts loopback IP literals for plain-HTTP redirects; "localhost" is rejected.
const LOOPBACK_HOSTS = new Set(['127.0.0.1', '[::1]'])

export function isTestEnvironment() {
  return process.env.NODE_ENV !== 'production'
}

export function isSpotifyConfigured() {
  return Boolean(process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET)
}

export function assertValidSpotifyRedirectUri(value: string) {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Spotify redirect URI is not a valid URL: ${value}`)
  }
  if (url.hash) throw new Error('Spotify redirect URI must not contain a fragment (#).')
  if (url.hostname === 'localhost') {
    throw new Error('Spotify does not accept "localhost" in redirect URIs. Use http://127.0.0.1:<port> or http://[::1]:<port>.')
  }
  if (url.protocol === 'http:' && !LOOPBACK_HOSTS.has(url.hostname)) {
    throw new Error('Spotify requires HTTPS for redirect URIs that are not loopback addresses.')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Spotify redirect URI must use http (loopback only) or https.')
  }
  return url.toString()
}

export function getSpotifyRedirectUri() {
  const override = process.env.SPOTIFY_REDIRECT_URI?.trim()
  if (override) return assertValidSpotifyRedirectUri(override)

  if (isTestEnvironment()) {
    const port = process.env.PORT || '3000'
    return assertValidSpotifyRedirectUri(`http://127.0.0.1:${port}${SPOTIFY_CALLBACK_PATH}`)
  }

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (!productionHost) {
    throw new Error('Set SPOTIFY_REDIRECT_URI or deploy on Vercel so the production redirect URI can be resolved.')
  }
  return assertValidSpotifyRedirectUri(`https://${productionHost}${SPOTIFY_CALLBACK_PATH}`)
}

export function spotifyCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: !isTestEnvironment(),
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  }
}
