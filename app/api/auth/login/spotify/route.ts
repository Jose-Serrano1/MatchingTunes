import { randomBytes } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import {
  SPOTIFY_SCOPES,
  SPOTIFY_STATE_COOKIE,
  getSpotifyRedirectUri,
  isSpotifyConfigured,
  isTestEnvironment,
  spotifyCookieOptions,
} from '@/lib/spotify'

export async function GET(request: NextRequest) {
  if (!isSpotifyConfigured()) {
    return NextResponse.redirect(new URL('/?spotify=not_configured', request.url))
  }

  const redirectUri = new URL(getSpotifyRedirectUri())

  // The state cookie must be set on the same origin Spotify redirects back to,
  // so a local visit through localhost is moved to the 127.0.0.1 loopback first.
  if (isTestEnvironment() && request.nextUrl.host !== redirectUri.host) {
    return NextResponse.redirect(new URL(request.nextUrl.pathname, redirectUri.origin))
  }

  const state = randomBytes(16).toString('hex')
  const authorizeUrl = new URL('https://accounts.spotify.com/authorize')
  authorizeUrl.search = new URLSearchParams({
    response_type: 'code',
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    scope: SPOTIFY_SCOPES.join(' '),
    redirect_uri: redirectUri.toString(),
    state,
  }).toString()

  const response = NextResponse.redirect(authorizeUrl)
  response.cookies.set(SPOTIFY_STATE_COOKIE, state, spotifyCookieOptions(600))
  return response
}
