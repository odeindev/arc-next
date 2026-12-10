//@app/account/page.tsx
"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import UserProfile from "@/features/account/user-profile";

export default function AccountPage() {
  const router = useRouter();

  // Проверка аутентификации: гостя отправляем на главную с открытым окном входа
  const { status } = useSession({
    required: true,
    onUnauthenticated() {
      router.replace("/?auth=login");
    },
  });

  // Показываем загрузку, пока проверяется сессия
  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen texture-quartz bg-surface-deep">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-cool"></div>
      </div>
    );
  }

  // Передаем управление компоненту UserProfile
  return <UserProfile />;
}
