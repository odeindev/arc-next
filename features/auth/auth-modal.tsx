// features/auth/auth-modal.tsx

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/shared/ui/modal";
import { LoginForm } from "@/features/auth/login-form";
import { RegistrationForm } from "@/features/auth/registration-form";
import { PasswordResetForm } from "@/features/auth/password-reset-form";
import { VerificationForm } from "@/features/auth/verification-form";

interface AuthModalProps {
  isOpen: boolean;
  view: "login" | "register" | "reset" | "verify";
  verificationData: { email: string } | null;
  onClose: () => void;
  onSwitchToLogin: () => void;
  onSwitchToRegister: () => void;
  onSwitchToReset: () => void;
  onSwitchToVerification: (data: { email: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  view,
  verificationData,
  onClose,
  onSwitchToReset,
  onSwitchToVerification,
}) => {
  const router = useRouter();

  const handleLoginSuccess = () => {
    onClose();
    router.push("/account");
    router.refresh();
  };

  const handleRegistrationSuccess = (data: { email: string }) => {
    onSwitchToVerification(data);
  };

  const handleVerificationSuccess = () => {
    onClose();
    router.push("/account");
    router.refresh();
  };

  const handleResetSuccess = () => {
    onClose();
  };

  const getTitle = () => {
    switch (view) {
      case "login":
        return "Войдите в свой аккаунт";
      case "register":
        return "Регистрация аккаунта";
      case "reset":
        return "Восстановление пароля";
      case "verify":
        return "Подтверждение email";
      default:
        return "";
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()}>
      {view === "login" && (
        <LoginForm
          onSuccess={handleLoginSuccess}
          onForgotPassword={onSwitchToReset}
        />
      )}

      {view === "register" && (
        <RegistrationForm onSuccess={handleRegistrationSuccess} />
      )}

      {view === "reset" && <PasswordResetForm onSuccess={handleResetSuccess} />}

      {view === "verify" && verificationData && (
        <VerificationForm
          email={verificationData.email}
          onSuccess={handleVerificationSuccess}
        />
      )}
    </Modal>
  );
};
