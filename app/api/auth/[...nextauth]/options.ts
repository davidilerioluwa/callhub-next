import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials"; // 1. Import Credentials
import User from "@/app/lib/models/User";
import dbConnect from "@/app/lib/dbConnect";
import { getOrCreateUserId } from "@/lib/utils/auth/getOrCreateUserId";

export const authConfig: NextAuthConfig = {
  // 3. FORCE JWT strategy (Required for Credentials)
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  pages: {
    // verifyRequest: "/auth/verify-request",
    signIn: "/auth/signin",
  },
  callbacks: {
    async signIn({ user, account }) {
      console.log(user);

      if (!user.email) return false;

      // If signing in with credentials, check if verified
      if (account?.provider === "credentials") {
        await dbConnect();
        const dbUser = await User.findOne({ email: user.email });
        if (!dbUser?.isVerified) return false;
      }

      return true;
    },
    authorized({ auth, request: { nextUrl } }) {
      console.log("checking");

      const isLoggedIn = !!auth?.user;
      console.log(auth);

      if (isLoggedIn && nextUrl.pathname === "/api/auth/signin") {
        // After they authenticate, force them to a specific path
        // return Response.redirect(new URL("/welcome", nextUrl));
        console.log("welcome to calllhub");
      }
      return true;
    },
    async session({ session, token }) {
      if (session.user && token?.sub) {
        session.user.id = String(token.id);
        session.user.userId = String(token.userId);
        session.user.accountRole = String(token.accountRole);
        if (token.contactInformation) {
          session.user.contactInformation = token.contactInformation;
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user && user.email) {
        try {
          // 1. Get or Create the ID in MongoDB
          const userId = await getOrCreateUserId(user.email);
          console.log(userId);

          // 2. Attach it to the token
          token.userId = userId;

          // 3. Fetch and attach contactInformation so it's available everywhere
          const dbUser = await User.findOne({ email: user.email });
          token.accountRole = dbUser?.accountRole;
          if (dbUser?.contactInformation) {
            token.contactInformation = dbUser.contactInformation;
          }
        } catch (error) {
          console.error("Error creating user in DB:", error);
        }
      }
      return token;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
