// app/_components/header.tsx
"use client";

import { cn } from "@/shared/lib/utils";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  Suspense,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Container } from "@/shared/ui/container";
import { Button } from "@/shared/ui/button";
import { AuthModal } from "@/features/auth/auth-modal";
import { useAuthModal } from "@/features/auth/use-auth-modal";
import { navLinks } from "./links";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

interface HeaderProps {
  className?: string;
}

type AuthView = "login" | "register" | "reset";

// Открывает окно авторизации по адресу вида /?auth=login (например, из писем и со страниц сайта),
// после чего убирает параметр из адреса.
const OpenAuthFromQuery: React.FC<{ onOpen: (view: AuthView) => void }> = ({
  onOpen,
}) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const view = searchParams.get("auth");

  useEffect(() => {
    if (view === "login" || view === "register" || view === "reset") {
      onOpen(view);
      router.replace(pathname);
    }
  }, [view, pathname, router, onOpen]);

  return null;
};

export const Header: React.FC<HeaderProps> = ({ className }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { status } = useSession();

  // Используем хук для управления модальным окном
  const authModal = useAuthModal();

  const menuRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleOpenLogin = useCallback(() => {
    authModal.open("login");
    setIsMenuOpen(false);
  }, [authModal]);

  const handleOpenRegister = useCallback(() => {
    authModal.open("register");
    setIsMenuOpen(false);
  }, [authModal]);

  const handleOpenProfile = useCallback(() => {
    router.push("/account");
    setIsMenuOpen(false);
  }, [router]);

  const handleSignOut = useCallback(async () => {
    setIsMenuOpen(false);
    await signOut({ callbackUrl: "/" });
  }, []);

  // Отслеживание скролла для изменения фона
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Закрытие при клике вне меню
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isOutsideMenu = !menuRef.current?.contains(event.target as Node);

      if (isOutsideMenu) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isMenuOpen]);

  const renderNavLinks = (isMobile = false) => (
    <ul
      className={cn(
        "flex flex-col list-none text-fg font-semibold",
        isMobile ? "gap-8 items-center" : "md:flex-row gap-6",
      )}
    >
      {navLinks.map((link, index) => {
        const isActive = pathname === link.href;
        return (
          <li key={index}>
            <Link
              href={link.href}
              className={cn(
                "text-fg text-base font-bold relative transition-colors duration-300",
                "after:absolute after:bottom-[-2px] after:h-[2px] after:bg-link",
                "after:transition-all after:duration-300 hover:text-link-soft",
                isActive
                  ? "after:w-full after:left-0 text-link-hover"
                  : "after:w-0 after:right-0 hover:after:w-full hover:after:left-0",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const renderAuthButtons = (isMobile = false) => {
    const buttonClassName = isMobile ? "w-full" : "";

    // Пока сессия определяется, ничего не показываем, чтобы не мигали кнопки «Войти»
    if (status === "loading") return null;

    if (status === "authenticated") {
      return (
        <div
          className={cn(
            "flex space-x-2",
            isMobile && "flex-col space-x-0 space-y-2",
          )}
        >
          <Button
            color="turquoise"
            text="Профиль"
            className={buttonClassName}
            onClick={handleOpenProfile}
          />
          <Button
            color="red"
            text="Выйти"
            className={buttonClassName}
            onClick={handleSignOut}
          />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex space-x-2",
          isMobile && "flex-col space-x-0 space-y-2",
        )}
      >
        <Button
          color="blue"
          text="Войти"
          className={cn(
            buttonClassName,
            "transition-all duration-300 hover:shadow-lg hover:shadow-info-strong/20 hover:scale-105",
          )}
          onClick={handleOpenLogin}
        />
        <Button
          color="amber"
          variant="primary"
          text="Регистрация"
          className={cn(
            buttonClassName,
            "transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-105",
          )}
          onClick={handleOpenRegister}
        />
      </div>
    );
  };

  return (
    <>
      <header
        className={cn(
          "font-[Mulish] top-0 left-0 right-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "backdrop-blur-md bg-surface-deep/90 shadow-xl"
            : "bg-gradient-to-b from-surface-deep/90 to-surface/80 shadow-lg",
          className,
        )}
      >
        <Container className="py-4 px-4 lg:px-16">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1 group">
              <div className="relative overflow-hidden">
                <Image
                  src="/icons/logo.svg"
                  width={48}
                  height={48}
                  alt="Logo"
                  className="transition-all duration-500 ease-in-out group-hover:rotate-12 group-hover:scale-110"
                />
              </div>
              <h1 className="font-[Chakra_Petch] text-fg font-semibold text-xl hidden sm:block transition-all duration-300 group-hover:text-link-hover">
                Arc Craft
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">{renderNavLinks()}</nav>

            {/* Authentication Buttons */}
            <div className="hidden md:flex space-x-2">
              {renderAuthButtons()}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-fg p-1 rounded-md transition-all duration-300 hover:bg-highlight/10"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {isMenuOpen ? (
                <X
                  size={28}
                  className="transition-transform duration-300 rotate-90"
                />
              ) : (
                <Menu size={28} className="transition-transform duration-300" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div
              className="inset-0 z-40 bg-surface-deep/50 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
          )}
          <nav
            ref={menuRef}
            className={cn(
              "mt-4 p-6 md:hidden flex flex-col items-center gap-4 bg-surface rounded-lg shadow-xl",
              "transition-all duration-300 ease-in-out",
              isMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4 pointer-events-none absolute",
            )}
          >
            {renderNavLinks(true)}
            <div className="mt-6 w-full">{renderAuthButtons(true)}</div>
          </nav>
        </Container>
      </header>

      <Suspense fallback={null}>
        <OpenAuthFromQuery onOpen={authModal.open} />
      </Suspense>

      {/* Auth Modal - рендерится отдельно */}
      <AuthModal
        isOpen={authModal.isOpen}
        view={authModal.view}
        verificationData={authModal.verificationData}
        onClose={authModal.close}
        onSwitchToLogin={authModal.switchToLogin}
        onSwitchToRegister={authModal.switchToRegister}
        onSwitchToReset={authModal.switchToReset}
        onSwitchToVerification={authModal.switchToVerification}
      />
    </>
  );
};
