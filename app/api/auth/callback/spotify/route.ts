import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import {
  SPOTIFY_ACCESS_COOKIE,
  SPOTIFY_REFRESH_COOKIE,
  SPOTIFY_STATE_COOKIE,
  getSpotifyRedirectUri,
  isSpotifyConfigured,
  spotifyCookieOptions,
} from '@/lib/spotify'

function statesMatch(received: string | null, expected: string | undefined) {
  if (!received || !expected || received.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(received), Buffer.from(expected))
}

function finish(request: NextRequest, status: string) {
  const response = NextResponse.redirect(new URL(`/?spotify=${status}`, request.url))
  response.cookies.delete(SPOTIFY_STATE_COOKIE)
  return response
}

export async function GET(request: NextRequest) {
  if (!isSpotifyConfigured()) return finish(request, 'not_configured')

  const params = request.nextUrl.searchParams
  if (params.get('error')) return finish(request, 'denied')

  const code = params.get('code')
  if (!code || !statesMatch(params.get('state'), request.cookies.get(SPOTIFY_STATE_COOKIE)?.value)) {
    return finish(request, 'invalid_state')
  }

  const credentials = Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64')
  const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    // Must be byte-for-byte identical to the redirect_uri sent to /authorize.
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: getSpotifyRedirectUri() }),
    cache: 'no-store',
  })

  if (!tokenResponse.ok) return finish(request, 'token_error')

  const tokens = (await tokenResponse.json()) as { access_token: string; refresh_token?: string; expires_in: number }
  const response = finish(request, 'connected')
  response.cookies.set(SPOTIFY_ACCESS_COOKIE, tokens.access_token, spotifyCookieOptions(tokens.expires_in))
  if (tokens.refresh_token) {
    response.cookies.set(SPOTIFY_REFRESH_COOKIE, tokens.refresh_token, spotifyCookieOptions(60 * 60 * 24 * 30))
  }
  return response
}
