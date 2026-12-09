import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["ua", "en"],
  localeDetection: false,
  defaultLocale: "ua",
});

export const { Link, getPathname, redirect, usePathname, useRouter } =
  createNavigation(routing);
