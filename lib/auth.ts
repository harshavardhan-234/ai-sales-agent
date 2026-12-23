import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "@/lib/db/mongodb";
import { User } from "@/lib/db/models";
import { logger } from "@/lib/logger";

export const authOptions: NextAuthOptions = {
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
              params: {
                prompt: "consent",
                access_type: "offline",
                response_type: "code",
              },
            },
          }),
        ]
      : []),
    // Development / Local Demo Provider
    CredentialsProvider({
      id: "demo-creator",
      name: "Demo Creator Account",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "creator@example.com" },
      },
      async authorize(credentials) {
        try {
          await connectToDatabase();
          const email = credentials?.email?.toLowerCase().trim() || "creator@example.com";
          let user = await User.findOne({ email });

          if (!user) {
            user = await User.create({
              name: "Demo Creator",
              email,
              role: "creator",
              youtubeChannel: {
                channelName: "Tech & Coding Odyssey",
                niche: "AI, Tech Reviews & Coding",
                subscriberCount: 154000,
                averageViews: 45000,
                engagementRate: 6.8,
                description: "Deep dive tutorials, developer tools, and AI software breakdowns.",
              },
              preferences: {
                minimumBudget: 1500,
                preferredDeliverables: ["Dedicated Video", "Integrated Sponsor", "YouTube Shorts"],
                emailSignature: "Best,\nAlex | Creator Partnerships\nTech & Coding Odyssey",
              },
            });
            logger.info({ userId: user._id, email: user.email }, "Created initial demo creator user");
          }

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            image: user.image || null,
          };
        } catch (error) {
          logger.error({ error }, "Error in credentials authorize");
          return {
            id: "demo-user-fallback",
            name: "Alex Dev (Local Demo)",
            email: "alex@techcreator.com",
            image: null,
          };
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await connectToDatabase();
          const existingUser = await User.findOne({ email: user.email });
          if (!existingUser) {
            const newUser = await User.create({
              name: user.name || "Creator",
              email: user.email,
              image: user.image,
              role: "creator",
            });
            logger.info({ userId: newUser._id, email: newUser.email }, "Created new user via Google OAuth");
          }
        } catch (err) {
          logger.error({ err }, "Error synchronizing user on Google sign-in");
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    },
  },
  secret: process.env.AUTH_SECRET || "development_super_secret_auth_key_at_least_32_characters_long_12345",
};
