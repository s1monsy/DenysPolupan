import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["uk", "en", "pl"],

  // Disables automatic locale detection from browser (Accept-Language header)
  localeDetection: false,

  // Used when no locale matches
  defaultLocale: "uk",
});
