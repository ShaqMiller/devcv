// GET /api/github/auth
// Kicks off the GitHub OAuth flow

export function GET() {
  const url = new URL('https://github.com/login/oauth/authorize')
  url.searchParams.set('client_id', process.env.GITHUB_CLIENT_ID!)
  url.searchParams.set('scope', 'read:user public_repo')
  url.searchParams.set('redirect_uri', process.env.GITHUB_REDIRECT_URI!)

  return Response.redirect(url.toString())
}
