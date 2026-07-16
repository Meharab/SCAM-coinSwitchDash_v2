"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ZoblissLogo } from "../icons/common";
import {
  AwardIcon,
  BanknoteIcon,
  BarChart3Icon,
  BrushIcon,
  Calendar,
  CreditCardIcon,
  EyeIcon,
  HandMetalIcon,
  LandmarkIcon,
  MapPinIcon,
  MegaphoneIcon,
  PackageIcon,
  PaletteIcon,
  PenIcon,
  PenToolIcon,
  ReceiptIcon,
  ScissorsIcon,
  ShoppingBagIcon,
  StethoscopeIcon,
  SunIcon,
  UsersRound,
  WavesIcon,
  ZapIcon,
} from "lucide-react";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenu,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  NavigationMenuIndicator,
} from "@/components/ui/navigation-menu";
import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSession } from "next-auth/react";
import { trackButtonClick, trackLead } from "@/lib/gtag";
const navLinks = [
  {
    href: "/features",
    label: "Features",
    menu: [
      {
        category: "Run Your Business",
        items: [
          {
            title: "Calendar",
            href: "/features/booking-scheduling",
            icon: Calendar,
          },
          {
            title: "Team Members",
            href: "/features/staff-management",
            icon: LandmarkIcon,
          },
          {
            title: "Sales",
            href: "/features/sales",
            icon: BarChart3Icon,
          },
          {
            title: "Clients",
            href: "/features/client-management",
            icon: UsersRound,
          },
          {
            title: "Multi-Location",
            href: "/features/multi-location",
            icon: MapPinIcon,
          },
        ],
      },
      {
        category: "Grow Your Business",
        items: [
          {
            title: "Online Booking",
            href: "/features/online-booking",
            icon: ShoppingBagIcon,
          },
          {
            title: "Memberships",
            href: "/features/memberships",
            icon: AwardIcon,
          },
          {
            title: "Inventory",
            href: "/features/inventory-retail-management",
            icon: PackageIcon,
          },
        ],
      },
      {
        category: "Simplify Payments",
        items: [
          {
            title: "Invoices",
            href: "/features/invoices",
            icon: ReceiptIcon,
          },
          {
            title: "Payments",
            href: "/features/sales",
            icon: CreditCardIcon,
          },
          {
            title: "Payroll",
            href: "/features/payroll",
            icon: BanknoteIcon,
          },
        ],
      },
      // {
      //   category: "Client Experience",
      //   items: [
      //     {
      //       title: "Online Booking",
      //       href: "/features/booking-scheduling",
      //       icon: MousePointer2Icon,
      //     },
      //     {
      //       title: "Customer Tracking",
      //       href: "/features/client-management",
      //       icon: UserRoundIcon,
      //     },
      //     {
      //       title: "Notifications",
      //       href: "/features/marketing",
      //       icon: BellIcon,
      //     },
      //   ],
      // },
      {
        category: "Build Your Brand",
        items: [
          {
            title: "Marketing",
            tagline: "AI-powered campaigns to fill your book.",
            href: "/features/marketing",
            icon: MegaphoneIcon,
          },
          {
            title: "Design Services",
            tagline: "Custom branding for your business.",
            href: "/features/branding",
            icon: PaletteIcon,
          },
        ],
      },
    ],
  },
  {
    href: "/business-types",
    label: "Business Types",
    menu: [
      {
        category: "Beauty",
        items: [
          {
            title: "Hair Salons",
            href: "/business-types/hair-salons",
            icon: ScissorsIcon,
          },
          {
            title: "Barbershops",
            href: "/business-types/barbershops",
            icon: BrushIcon,
          },
          {
            title: "Nail Studios",
            href: "/business-types/nail-studios",
            icon: PenToolIcon,
          },
          {
            title: "Brow & Lash",
            href: "/business-types/brow-lash",
            icon: EyeIcon,
          },
          {
            title: "Makeup Artists",
            href: "/business-types/makeup-artists",
            icon: PaletteIcon,
          },
        ],
      },
      {
        category: "Wellness",
        items: [
          {
            title: "Day Spas",
            href: "/business-types/spas",
            icon: WavesIcon,
          },
          {
            title: "Massage Therapy",
            href: "/business-types/massage",
            icon: HandMetalIcon,
          },
          {
            title: "Medspas",
            href: "/business-types/med-spas",
            icon: StethoscopeIcon,
          },
        ],
      },
      {
        category: "Specialized Services",
        items: [
          {
            title: "Tattoo & Piercing",
            href: "/business-types/tattoo-piercing",
            icon: PenIcon,
          },
          {
            title: "Tanning Centers",
            href: "/business-types/tanning",
            icon: SunIcon,
          },
          {
            title: "Hair Removal",
            href: "/business-types/hair-removal",
            icon: ZapIcon,
          },
        ],
      },
    ],
  },
  { href: "/pricing", label: "Pricing" },
  { href: "/get-demo", label: "Get Demo" },
];

export function Header({ clasName = "" }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const dashboardHref =
    session?.role === "super_admin" ? "/admin/home" : "/calendar";

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 0);
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Check initial scroll position
    handleScroll();

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking on nav links
  const handleNavLinkClick = (label) => {
    setIsMobileMenuOpen(false);
    if (label) {
      trackButtonClick(`nav_${label.toLowerCase().replace(/\s+/g, "_")}`, {
        location: isMobileMenuOpen ? "mobile_header" : "desktop_header",
      });
    }
  };

  const isActiveHref = (href) =>
    href === "/"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "sticky inset-x-0 top-0 z-30 w-full transition-all",
        isScrolled ? "bg-white" : "bg-[#efecea] pt-4 md:pt-7",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 top-7 block rounded-[26px] transition-all duration-200",
          isScrolled
            ? "border-b border-neutral-100 bg-white/75 backdrop-blur-lg"
            : "border-b border-transparent bg-transparent",
        )}
      ></div>
      <div
        className={cn(
          "relative mx-1.5 max-w-7xl rounded-[26px] bg-white px-3 md:mx-auto md:w-full lg:px-4 lg:py-2 xl:px-4",
          clasName,
        )}
      >
        <div className="flex h-14 items-center justify-between md:h-14">
          <Link href="/" className="basis-0">
            <ZoblissLogo className="h-auto w-38" />
          </Link>

          <div className="flex items-center gap-8">
            <NavigationMenu className="text-md hidden items-center md:flex">
              <NavigationMenuViewport className="top-6 -left-1/5 ml-3.5 h-[460px] rounded-3xl border-none bg-white shadow-[0_8px_50px_#80808026] md:w-6xl" />
              {/*<NavigationMenuViewport className="md:w-full right-0 top-23.5 fixed rounded-none rounded-b-4xl border-t-0  h-[460px] shadow-[0px_12px_14px_#00000017]" />{" "}*/}
              {/*bg-black/20 backdrop-blur-xs*/}
              <NavigationMenuList>
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    {link.menu ? (
                      <>
                        <NavigationMenuTrigger className="flex items-center rounded-lg px-4 py-2 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-900/5 hover:text-neutral-900">
                          {link.label}
                          {isActiveHref(link.href) && (
                            <div className="bg-fe-primary absolute top-full left-[43%] mt-1 hidden h-1 w-[17px] -translate-x-1/2 rounded-full lg:block"></div>
                          )}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="bg-white md:w-full">
                          {/*<NavigationMenuContent className="md:w-full">*/}
                          <ul
                            className={cn(
                              "mx-auto flex max-w-7xl gap-20 p-8 pt-10",
                            )}
                          >
                            {link.menu.map((menuItems) => {
                              return (
                                <div key={menuItems.category}>
                                  <h1 className="relative mb-10 inline-block text-lg font-medium text-neutral-800">
                                    {menuItems.category}
                                    <span className="vai-[#ff5e62] absolute -bottom-1.5 left-0 h-1 w-full rounded-full bg-linear-to-r from-[#ff9966] to-[#ffc53d] opacity-75"></span>
                                  </h1>
                                  {menuItems.items.map((menuItem) => (
                                    <li key={menuItem.title}>
                                      <NavigationMenuLink asChild>
                                        <Link
                                          href={menuItem.href}
                                          className={cn(
                                            "block space-y-1 rounded-lg py-3 leading-none underline-offset-8 select-none hover:underline focus:underline",
                                            isActiveHref(menuItem.href) &&
                                              "decoration-fe-primary underline decoration-2",
                                          )}
                                        >
                                          <div className="flex items-center space-x-4 text-neutral-800">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800">
                                              <menuItem.icon
                                                className="size-5 text-white"
                                                strokeWidth={1.5}
                                              />
                                            </div>
                                            <h6 className="text-lg text-neutral-800">
                                              {menuItem.title}
                                            </h6>
                                          </div>
                                        </Link>
                                      </NavigationMenuLink>
                                    </li>
                                  ))}
                                </div>
                              );
                            })}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex items-center rounded-lg px-4 py-2 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-900/5 hover:text-neutral-900"
                          href={link.href}
                          onClick={() => handleNavLinkClick(link.label)}
                        >
                          {link.label}
                          {isActiveHref(link.href) && (
                            <div className="bg-fe-primary absolute top-full left-1/2 mt-1 hidden h-1 w-[17px] -translate-x-1/2 rounded-full lg:block"></div>
                          )}
                        </Link>
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
                {/*<NavigationMenuIndicator  />*/}
              </NavigationMenuList>
              <NavigationMenuIndicator />
            </NavigationMenu>

            {/* Mobile menu */}
            <nav
              className={cn(
                "fixed inset-0 z-20 max-h-screen w-full overflow-y-auto bg-white px-5 py-16 lg:hidden dark:bg-black dark:text-white/70",
                isMobileMenuOpen ? "block" : "hidden",
              )}
            >
              <ul className="grid divide-y divide-neutral-200 dark:divide-white/[0.15]">
                {navLinks.map((link) => (
                  <li key={link.label} className="py-3">
                    {link.menu ? (
                      <Accordion
                        type="single"
                        collapsible
                        className="w-full md:w-md"
                      >
                        <AccordionItem value="1">
                          <AccordionTrigger
                            className={cn(
                              "rounded-none py-0",
                              isActiveHref(link.href) &&
                                "decoration-fe-primary underline decoration-2 underline-offset-8",
                            )}
                            arrowClassName="size-4 text-neutral-900"
                          >
                            {link.label}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div
                              className={cn(
                                "mt-4 flex flex-col gap-6 rounded-2xl bg-neutral-100 px-3 py-6",
                              )}
                            >
                              {link.menu.map((menuItems) => {
                                return (
                                  <div key={menuItems.category}>
                                    <h1 className="relative mb-6 inline-block text-base text-neutral-800">
                                      {menuItems.category}
                                      <span className="vai-[#ff5e62] absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-[#ff9966] to-[#ffc53d]"></span>
                                    </h1>
                                    <div className="grid grid-cols-1">
                                      {menuItems.items.map((menuItem) => (
                                        <div key={menuItem.title}>
                                          <Link
                                            href={menuItem.href}
                                            className={cn(
                                              "block space-y-1 rounded-lg py-3 leading-none underline-offset-8 select-none hover:underline focus:underline",
                                              isActiveHref(menuItem.href) &&
                                                "decoration-fe-primary underline decoration-2",
                                            )}
                                          >
                                            <div className="flex items-center space-x-4 text-neutral-800">
                                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800">
                                                <menuItem.icon
                                                  className="size-4 text-white"
                                                  strokeWidth={1.8}
                                                />
                                              </div>
                                              <h6 className="text-base text-neutral-800">
                                                {menuItem.title}
                                              </h6>
                                            </div>
                                          </Link>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ) : (
                      <Link
                        className={cn(
                          "flex w-full font-medium capitalize",
                          isActiveHref(link.href) &&
                            "decoration-fe-primary underline decoration-2 underline-offset-8",
                        )}
                        href={link.href}
                        onClick={() => handleNavLinkClick(link.label)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="py-3">
                <Button
                  className={cn(
                    "bg-fe-primary h-9 w-full px-4 hover:bg-neutral-800 hover:ring-4 hover:ring-neutral-200",
                  )}
                  asChild
                >
                  <Link
                    href="/signup"
                    onClick={() =>
                      trackLead({
                        source: "header_mobile",
                        cta_label: "try_it_for_free",
                      })
                    }
                  >
                    Try it for free
                  </Link>
                </Button>
              </div>
            </nav>
          </div>

          <div className="flex items-center justify-end gap-3">
            {session ? (
              <Link
                href={dashboardHref}
                className="text-content-emphasis hover:bg-muted flex h-9 items-center rounded-lg border border-[#11110d52] bg-white px-4 text-sm font-medium md:h-11"
                onClick={() =>
                  trackButtonClick("dashboard", {
                    location: "header",
                  })
                }
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-content-emphasis hover:bg-muted flex h-9 items-center rounded-lg border border-[#11110d52] bg-white px-4 text-sm font-medium md:h-11"
                  onClick={() =>
                    trackButtonClick("login", {
                      location: "header",
                    })
                  }
                >
                  Log in
                </Link>
                <Button
                  className={cn(
                    "bg-fe-primary hover:ring-fe-primary/50 hover:fe-primary hidden h-9 px-4 font-medium text-white hover:ring-4 md:inline-flex md:h-11",
                  )}
                  asChild
                >
                  <Link
                    href="/signup"
                    onClick={() =>
                      trackLead({
                        source: "header_desktop",
                        cta_label: "try_it_for_free",
                      })
                    }
                  >
                    Try it for free
                  </Link>
                </Button>
              </>
            )}

            <button
              className="z-30 rounded-full p-2 transition-colors duration-200 hover:bg-neutral-200 focus:outline-none active:bg-neutral-300 md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                // Close icon (X)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-neutral-600 dark:text-white/70"
                >
                  <path d="m6 6 12 12"></path>
                  <path d="m18 6-12 12"></path>
                </svg>
              ) : (
                // Menu icon (hamburger)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-neutral-600 dark:text-white/70"
                >
                  <line x1="4" x2="20" y1="12" y2="12"></line>
                  <line x1="4" x2="20" y1="6" y2="6"></line>
                  <line x1="4" x2="20" y1="18" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
