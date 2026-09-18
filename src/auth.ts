import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Google sign-in restricted to exactly one address: ADMIN_EMAIL.
 *
 * Anyone can reach the sign-in button, but the signIn callback refuses every
 * account but that one, so no session is ever issued to anybody else. Sessions
 * are JWTs — there is no user table, because there is only ever one user.
 *
 * Environment: AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, ADMIN_EMAIL.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  callbacks: {
    signIn({ profile }) {
      const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      // An unset ADMIN_EMAIL locks everyone out rather than letting anyone in.
      if (!admin) return false;
      return profile?.email_verified === true && profile.email?.toLowerCase() === admin;
    },
  },
  // Both land back on /admin, which renders the sign-in screen and reports
  // a refusal rather than sending the visitor to a stock Auth.js page.
  pages: { signIn: "/admin", error: "/admin" },
});

/**
 * The single authorisation check, used by the admin page and independently by
 * every server action behind it. Actions are their own public endpoints — a
 * rendered page having passed this check says nothing about the caller of an
 * action, so each one re-checks.
 */
export async function isAdmin(): Promise<boolean> {
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!admin) return false;
  const session = await auth();
  return session?.user?.email?.toLowerCase() === admin;
}
