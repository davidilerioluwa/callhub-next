import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials"; // 1. Import Credentials
import User from "@/app/lib/models/User";
import dbConnect from "@/app/lib/dbConnect";
import { getOrCreateUserId } from "@/lib/utils/auth/getOrCreateUserId";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/app/lib/mongodb";
import bcrypt from "bcrypt";

export const authConfig: NextAuthConfig = {
  adapter: MongoDBAdapter(clientPromise),
  // 3. FORCE JWT strategy (Required for Credentials)
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        await dbConnect();
        const user = await User.findOne({ email: credentials.email });

        if (!user || !user.password)
          throw new Error("Invalid email or password");

        if (!user.isVerified)
          throw new Error("Please verify your email before logging in");

        const isPasswordValid = await bcrypt.compare(
          String(credentials.password),
          user.password,
        );
        if (!isPasswordValid) throw new Error("Invalid email or password");

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.contactInformation?.fullname || user.email,
        };
      },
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
          const userId = await getOrCreateUserId(user.email, true);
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
