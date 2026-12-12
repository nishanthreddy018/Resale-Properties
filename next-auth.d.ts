import "next-auth";
declare module "next-auth" { interface Session { user: { id: string; role: "ADMIN"|"USER" } & import("next-auth").DefaultSession["user"] } }
