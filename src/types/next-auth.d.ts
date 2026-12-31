import { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    token: string;
    role: string;
  }

  interface Session {
    user: {
      token: string;
      role: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token: string;
    role: string;
  }
}
