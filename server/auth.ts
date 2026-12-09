// server/auth.ts

import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/server/db";
import bcrypt from "bcryptjs";
import { normalizeEmail } from "@/components/shared/lib/utils";
import { confirmEmailWithCode } from "@/server/verification";
import { verifyEmailRequestSchema } from "@/components/features/auth/model/schemas";
import type { NextAuthOptions } from "next-auth";

function toSessionUser(user: {
  id: string;
  email: string;
  username: string | null;
}) {
  return {
    id: user.id,
    email: user.email,
    name: user.username || null,
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Пароль", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findFirst({
          where: {
            email: {
              equals: normalizeEmail(credentials.email),
              mode: "insensitive",
            },
          },
        });

        if (!user || !user.emailVerified) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );
        if (!isValid) return null;

        return toSessionUser(user);
      },
    }),
    // Автовход сразу после подтверждения email: код из письма одновременно
    // подтверждает адрес и создаёт сессию. Пароль в браузере хранить не нужно.
    // Работает только для ещё не подтверждённого аккаунта и только один раз.
    CredentialsProvider({
      id: "email-code",
      name: "Email code",
      credentials: {
        email: { label: "Email", type: "email" },
        code: { label: "Код", type: "text" },
      },
      async authorize(credentials) {
        const parsed = verifyEmailRequestSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await confirmEmailWithCode(
          parsed.data.email,
          parsed.data.code,
        );
        if (!user) return null;

        return toSessionUser(user);
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 дней
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // Используем параметр user
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        // Используем параметр token
        session.user.id = token.id as string;
        session.user.email = token.email as string;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Если URL уже начинается с базового URL, оставляем его как есть
      if (url.startsWith(baseUrl)) return url;
      // По умолчанию перенаправляем на страницу аккаунта
      return `${baseUrl}/account`;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
};
