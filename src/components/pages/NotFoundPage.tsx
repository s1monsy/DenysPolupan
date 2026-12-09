import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

export function NotFoundPage() {
  const t = useTranslations("not_found");

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found-content">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-title">{t("label")}</h1>
        <p className="not-found-description">{t("subtitle")}</p>
        <Button asChild variant="studio" size="auto" className="not-found-home">
          <Link href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            {t("btn")}
          </Link>
        </Button>
      </div>
    </section>
  );
}
