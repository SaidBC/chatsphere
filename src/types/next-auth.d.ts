import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      username: string;
      role: string;
      bio: string;
      emailVerified: Date | null;
    };
  }

  interface User {
    id: string;
    email: string;
    username: string;
    role: string;
    bio: string;
    emailVerified: Date | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    email: string;
    username: string;
    role: string;
    bio: string;
    emailVerified: Date | null;
  }
}
