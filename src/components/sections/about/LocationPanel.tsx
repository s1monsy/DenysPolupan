"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { countryFromTimeZone, countryLocation, type CountryCode } from "@/lib/locations";
import { CountryFlag } from "./CountryFlag";
import { LocationGlobe } from "./LocationGlobe";

const noServerValue = () => undefined;
const subscribeOnce = () => () => {};

function readVisitorCountry() {
  return countryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
}

function subscribeOffset(notify: () => void) {
  const interval = window.setInterval(notify, 60_000);
  return () => window.clearInterval(interval);
}

export function LocationPanel({ country }: { country: CountryCode }) {
  const t = useTranslations("about");
  const locale = useLocale();
  const home = countryLocation(country);
  const visitor = useSyncExternalStore(subscribeOnce, readVisitorCountry, noServerValue);
  const names = useMemo(() => new Intl.DisplayNames(locale === "ua" ? "uk" : "en", { type: "region" }), [locale]);
  const offsetFormatter = useMemo(() => new Intl.DateTimeFormat("en", {
    timeZone: home.zone,
    timeZoneName: "shortOffset",
  }), [home.zone]);
  const offset = useSyncExternalStore(subscribeOffset, () => offsetFormatter.formatToParts(Date.now())
    .find(({ type }) => type === "timeZoneName")?.value.replace("GMT", "UTC"), noServerValue);
  const ownerCountry = names.of(country) ?? country;
  const visitorCountry = visitor ? names.of(visitor) ?? visitor : undefined;
  const workingFrom = t("working_from", { code: country, country: ownerCountry, offset: offset ? ` (${offset})` : "" });

  return (
    <Card className="about-location">
      <h3>{t("location")}</h3>
      <p className="about-location-workday">
        <strong><CountryFlag code={country} />{workingFrom}.</strong>
        {country === "UA" && <> {t("location_workday")}</>}
      </p>
      {visitor && visitorCountry && (
        <div className="about-location-info">
          <span className="about-location-label">
            <CountryFlag code={visitor} />
              {t(visitor === country ? "same_location" : "visitor_location", { code: visitor, country: visitorCountry })}
          </span>
          <p>{t("time_zone_source")}</p>
        </div>
      )}
      <LocationGlobe
        homeCode={country}
        visitorCode={visitor === country ? undefined : visitor}
        label={t("globe_controls")}
      />
    </Card>
  );
}
