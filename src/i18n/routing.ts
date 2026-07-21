import {defineRouting} from "next-intl/routing";
import {createNavigation} from "next-intl/navigation";

export const locales = ["en", "my", "ms", "zh", "th", "hi", "ar", "es", "fr", "ja", "ko"] as const;
export type AppLocale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always"
});

export const {Link, redirect, usePathname, useRouter, getPathname} = createNavigation(routing);
