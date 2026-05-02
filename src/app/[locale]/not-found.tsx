"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { GridBackground } from "@/components/ui/GridBackground";
import { ArrowIcon } from "@/components/ui/icons";

export default function NotFound() {
  const t = useTranslations("not_found");
  const locale = useLocale();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-bg">
      <GridBackground />
      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="flex items-center gap-5 w-64">
          <div className="flex-1 h-px bg-accent" />
          <h2 className="uppercase tracking-widest text-sm font-medium text-accent shrink-0">
            {t("label")}
          </h2>
          <div className="flex-1 h-px bg-accent" />
        </div>
        <h1 className="text-404 font-display font-light text-fg mb-4">
          4<span className="text-accent">0</span>4
        </h1>
        <div className="flex flex-col items-center gap-5">
          <p>{t("subtitle")}</p>
          <Link
            href="/"
            className="bg-accent px-5.5 py-2 rounded-sm text-white flex items-center gap-2 transition duration-200 hover:scale-[1.05]"
          >
            <ArrowIcon size={14} direction="left" />
            {t("btn")}
          </Link>
        </div>
        <div>
          <p className="text-fg-muted/50 text-[10px]">D. Polupan</p>
        </div>
      </div>
    </div>
  );
}
