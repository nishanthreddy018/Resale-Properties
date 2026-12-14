import NextAuth from "next-auth";
import authConfig from "./auth.config";
import type { AppRole } from "./next-auth";

function normalizeRole(value: unknown): AppRole {
  return value === "ADMIN" ? "ADMIN" : "USER";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    // Add your login providers here if you had any previously
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = normalizeRole(user.role);
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = normalizeRole(token.role);
      }
      return session;
    },
  },
});