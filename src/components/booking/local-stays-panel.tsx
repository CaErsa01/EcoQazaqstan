"use client";

import { BOOKING_LISTINGS } from "@/domain/data/places";
import { useTranslation } from "@/hooks/use-translation";

const TYPE_KEY = {
  hotel: "booking.local.stay",
  excursion: "booking.local.trip",
  guide: "booking.local.guide",
} as const;

export function LocalStaysPanel() {
  const { t, loc } = useTranslation();

  return (
    <div className="space-y-3">
      <p className="text-sm text-charcoal/70">{t("booking.local.lead")}</p>
      <ul className="space-y-2">
        {BOOKING_LISTINGS.map((item) => {
          const price = item.pricePerNight ?? item.pricePerPerson ?? 0;
          const unit = item.pricePerNight ? t("booking.local.perNight") : t("booking.local.perPerson");
          return (
            <li key={item.id} className="rounded-xl border border-charcoal/10 bg-white p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-heritage">
                {t(TYPE_KEY[item.type])}
              </p>
              <p className="mt-1 font-semibold text-charcoal">{loc(item.name)}</p>
              <p className="mt-1 text-xs text-charcoal/70">{loc(item.description)}</p>
              <p className="mt-2 text-xs text-charcoal/55">{loc(item.location)}</p>
              <p className="mt-1 text-sm font-bold text-charcoal">
                {price.toLocaleString()} ₸
                <span className="text-[11px] font-normal text-charcoal/50"> / {unit}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
