"use client";

import Link from "next/link";
import { ArrowRight, LogOut, Menu, User, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

import { ZoblissLogo } from "@/components/icons/common";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useApi from "@/hooks/useApi";
import { cn } from "@/lib/utils";

import {
  clientHubItems,
  getProfileImage,
  MarketplaceAccountMenu,
} from "./MarketplaceAccountMenu";
import { SearchBox } from "./SearchBox";

export function MarketplaceHeader({
  showCompactSearch,
  filters,
  onSelect,
  onSearch,
  sticky = true,
  desktopSearch = true,
  mobileSearch = false,
  mobileMenu = false,
  marketplaceItems,
  className,
}) {
  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-[70] w-full transition-all",
        "relative",
        sticky && "sticky",
        showCompactSearch ? "bg-white" : "bg-[#efecea] md:pt-7",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 block transition-all duration-200 md:top-7 md:rounded-[26px]",
          showCompactSearch
            ? "border-b border-neutral-100 bg-white/75 backdrop-blur-lg"
            : "border-b border-transparent bg-transparent",
        )}
      />
      <div className="relative bg-white px-4 md:mx-auto md:w-full md:max-w-screen-2xl md:rounded-[26px] md:px-6 lg:px-8 lg:py-2">
        <div className="grid min-h-16 grid-cols-[auto_minmax(0,1fr)] items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]">
          <Link
            href="/marketplace"
            className="flex min-w-0 items-center"
            aria-label="Zobliss marketplace"
          >
            <ZoblissLogo className="h-auto w-36 shrink-0 lg:w-38" />
          </Link>

          <div className="hidden min-w-0 justify-self-stretch lg:block">
            {showCompactSearch && desktopSearch && (
              <SearchBox
                compact
                filters={filters}
                onSelect={onSelect}
                onSearch={onSearch}
                marketplaceItems={marketplaceItems}
              />
            )}
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/"
              className="text-content-emphasis hover:bg-muted hidden h-11 items-center rounded-lg border border-[#11110d52] bg-white px-4 text-sm font-medium transition xl:flex"
            >
              List your business
            </Link>
            <MarketplaceAccountMenu />
            {mobileMenu ? <MobileMenuDialog /> : null}
          </div>
        </div>
      </div>
      {showCompactSearch && mobileSearch ? (
        <div className="border-t border-neutral-100 px-5 pt-3 pb-3 lg:hidden">
          <SearchBox
            compact
            mobileSummary
            filters={filters}
            onSelect={onSelect}
            onSearch={onSearch}
            marketplaceItems={marketplaceItems}
          />
        </div>
      ) : null}
    </header>
  );
}

function MobileMenuDialog() {
  const api = useApi();
  const { data: session, status } = useSession();
  const isClient = status === "authenticated" && session?.role === "client";
  const profileImage = getProfileImage(session?.user_profile_image);

  const handleLogout = async () => {
    try {
      await api.post("api/client-hub/logout");
    } catch (error) {
      console.error("Client logout failed:", error);
    } finally {
      await signOut({
        redirect: true,
        callbackUrl: "/login/client",
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full border border-neutral-200 bg-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 overflow-hidden border-0 bg-white p-0 shadow-none sm:rounded-none"
      >
        <DialogTitle className="sr-only">Menu</DialogTitle>
        <div className="flex min-h-16 items-center justify-between border-b border-neutral-100 px-5">
          <ZoblissLogo className="h-auto w-32" />
          <DialogClose className="flex size-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-950">
            <X className="size-5" />
            <span className="sr-only">Close menu</span>
          </DialogClose>
        </div>
        <div className="h-[calc(100dvh-64px)] overflow-y-auto bg-neutral-50 px-5 py-8">
          {isClient ? (
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-neutral-950 text-white">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <User className="size-5" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-neutral-950">
                    {[session?.first_name, session?.last_name]
                      .filter(Boolean)
                      .join(" ") || "Client account"}
                  </p>
                  {session?.email ? (
                    <p className="truncate text-sm text-neutral-500">
                      {session.email}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="space-y-3">
                {clientHubItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <DialogClose key={item.label} asChild>
                      <Link
                        href={item.href}
                        className="flex min-h-14 items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="size-4" />
                          {item.label}
                        </span>
                        <ArrowRight className="size-4" />
                      </Link>
                    </DialogClose>
                  );
                })}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex min-h-14 w-full items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm"
                >
                  <span className="flex items-center gap-3">
                    <LogOut className="size-4" />
                    Log out
                  </span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-neutral-950">
                  For customers
                </h2>
                <div className="grid gap-3">
                  <DialogClose asChild>
                    <Link
                      href="/login/client"
                      className="text-fe-primary flex min-h-14 items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium shadow-sm"
                    >
                      Customer log in
                      <ArrowRight className="size-4 text-neutral-950" />
                    </Link>
                  </DialogClose>
                  <DialogClose asChild>
                    <Link
                      href="/login/client"
                      className="flex min-h-14 items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm"
                    >
                      Customer register
                      <ArrowRight className="size-4" />
                    </Link>
                  </DialogClose>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-neutral-950">
                  For businesses
                </h2>
                <div className="grid gap-3">
                  <DialogClose asChild>
                    <Link
                      href="/login"
                      className="flex min-h-14 items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm"
                    >
                      Business log in
                      <ArrowRight className="size-4" />
                    </Link>
                  </DialogClose>
                  <DialogClose asChild>
                    <Link
                      href="/signup"
                      className="flex min-h-14 items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm"
                    >
                      Business register
                      <ArrowRight className="size-4" />
                    </Link>
                  </DialogClose>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 border-t border-neutral-200 pt-5">
            <DialogClose asChild>
              <Link
                href="/"
                className="flex min-h-14 items-center justify-between rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white"
              >
                List your business
                <ArrowRight className="size-4" />
              </Link>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
