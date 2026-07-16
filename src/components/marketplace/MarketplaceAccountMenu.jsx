"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Heart,
  LogOut,
  ReceiptText,
  User,
  Wallet,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useApi from "@/hooks/useApi";
import { cn, getFullName, getInitials } from "@/lib/utils";

const clientHubItems = [
  {
    label: "Profile",
    href: "/client-hub/profile",
    icon: User,
  },
  {
    label: "Activity",
    href: "/client-hub/appointment",
    icon: CalendarDays,
  },
  {
    label: "Wallet",
    href: "/client-hub/wallet",
    icon: Wallet,
  },
  {
    label: "Favorites",
    href: "/client-hub/favorites",
    icon: Heart,
  },
  {
    label: "Invoices",
    href: "/client-hub/invoice",
    icon: ReceiptText,
  },
];

const getProfileImage = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image) || image.startsWith("/")) return image;

  const storageEndpoint = process.env.NEXT_PUBLIC_STORAGE_END_POINT || "";
  return storageEndpoint ? `${storageEndpoint}${image}` : image;
};

export function MarketplaceAccountMenu({ className, loginClassName }) {
  const api = useApi();
  const { data: session, status } = useSession();
  const isClient = status === "authenticated" && session?.role === "client";

  if (status === "loading") {
    return <div className={cn("hidden h-11 w-24 xl:block", className)} />;
  }

  if (!isClient) {
    return (
      <Link
        href="/login/client"
        className={cn(
          "text-content-emphasis hover:bg-muted hidden h-11 items-center rounded-lg border border-[#11110d52] bg-white px-4 text-sm font-medium transition xl:flex",
          loginClassName,
          className,
        )}
      >
        Log in
      </Link>
    );
  }

  const fullName =
    getFullName(session?.first_name, session?.last_name) ||
    session?.email ||
    "Client";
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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "hidden min-h-11 items-center gap-2 rounded-full border border-neutral-300 bg-white py-1 pr-4 pl-1.5 text-neutral-950 transition hover:border-neutral-400 xl:flex",
            className,
          )}
          aria-label="Open client menu"
        >
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-950 text-sm font-semibold text-white">
            {profileImage ? (
              <img
                src={profileImage}
                alt=""
                className="size-full object-cover"
              />
            ) : (
              getInitials(session?.first_name, session?.last_name) || (
                <User className="size-4" />
              )
            )}
          </span>
          <ChevronDown className="size-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64 rounded-xl border border-neutral-200 bg-white p-3 shadow-xl"
      >
        <DropdownMenuLabel className="px-2 py-2 text-base font-semibold text-neutral-950">
          {fullName}
        </DropdownMenuLabel>
        {clientHubItems.map((item) => {
          const Icon = item.icon;

          return (
            <DropdownMenuItem key={item.label} asChild>
              <Link
                href={item.href}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-neutral-950"
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuItem
          onSelect={handleLogout}
          className="cursor-pointer rounded-lg px-2 py-2.5 text-sm text-neutral-950"
        >
          <LogOut className="size-4" />
          Log out
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-3 bg-neutral-200" />
        <DropdownMenuItem asChild>
          <Link
            href="/"
            className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold text-neutral-950"
          >
            <BriefcaseBusiness className="size-4" />
            For businesses
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { clientHubItems, getProfileImage };
