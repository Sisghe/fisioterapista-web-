import NextAuth from "next-auth";
import EmailProvider from "next-auth/providers/email";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db";
import { sendMagicLinkEmail } from "@/lib/email";
import { isEmailAllowed } from "@/lib/admin";
import { logInfo } from "@/lib/logger";

const emailFrom = process.env.EMAIL_FROM ?? "noreply@localhost";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  providers: [
    EmailProvider({
      from: emailFrom,
      sendVerificationRequest: async ({ identifier, url }) => {
        await sendMagicLinkEmail({ to: identifier, url });
      }
    })
  ],
  callbacks: {
    signIn: async ({ user, email }) => {
      const address = user.email ?? email?.email;
      if (!isEmailAllowed(address)) {
        logInfo("auth_denied", { email: address });
        return false;
      }
      return true;
    },
    session: async ({ session, user }) => {
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    }
  },
  pages: {
    signIn: "/admin/login"
  }
});
