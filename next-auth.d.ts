import "next-auth";
import type { DefaultSession } from "next-auth";
import type { JWT } from "next-auth/jwt";

export type AppRole = "ADMIN" | "USER";

declare module "next-auth" {
  interface User {
    role?: AppRole | null;
  }

  interface Session {
    user: {
      role?: AppRole | null;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: AppRole;
  }
}