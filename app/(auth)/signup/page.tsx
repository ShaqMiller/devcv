import { redirect } from 'next/navigation'

// Signup and login are the same flow (magic link auto-creates accounts).
// Middleware redirects authenticated users away from /signup; unauthenticated
// users land here from CTAs and get sent to the login form.
export default function SignupPage() {
  redirect('/login')
}
