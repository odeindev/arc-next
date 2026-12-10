// app/reset-password/[token]/page.tsx
import type { Metadata } from "next";
import { NewPasswordForm } from "@/features/auth/new-password-form";

export const metadata: Metadata = {
  title: "Новый пароль — Arc Craft",
  robots: { index: false, follow: false },
  // Токен в адресе не должен утекать на другие сайты через заголовок Referer
  referrer: "no-referrer",
};

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <div className="flex min-h-screen items-start justify-center texture-quartz bg-surface-deep px-4 pt-16">
      <NewPasswordForm token={token} />
    </div>
  );
}
