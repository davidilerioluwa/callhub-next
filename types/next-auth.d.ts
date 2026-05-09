import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `auth`, contains the session data.
   */
  interface Session {
    user: {
      /** The custom unique ID you generated (10 chars). */
      userId?: string;
      /** The database internal ID. */
      id: string;
      contactInformation?: {
        email?: string;
        phoneNumber?: string;
        fullname?: string;
      };
    } & DefaultSession["user"];
  }

  /**
   * The shape of the user object as it exists in the database/adapter.
   */
  interface User {
    userId?: string;
    contactInformation?: {
      email?: string;
      phoneNumber?: string;
      fullname?: string;
    };
    accountRole?: string;
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    userId?: string;
    id?: string;
    accountRole?: string;
    contactInformation?: {
      email?: string;
      phoneNumber?: string;
      fullname?: string;
    };
  }
}
