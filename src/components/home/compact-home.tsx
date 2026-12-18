"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Map,
  Route,
  BedDouble,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/hooks/use-translation";
import { useAppStore } from "@/stores/use-app-store";
import type { Locale } from "@/domain/types";
import { SafeImage } from "@/components/shared/safe-image";
import { HERO_IMAGE } from "@/lib/images";
import { FeaturePanel, type FeatureId } from "./feature-panels";
import { cn } from "@/lib/utils";
import { ECO_REGIONS } from "@/domain/data/regions";
import { useMapModuleStore } from "@/modules/map/store/use-map-module-store";

type NavItem = {
  id: FeatureId;
  icon: typeof Map;
  index: string;
  labelKey: string;
  descKey: string;
};

const NAV: NavItem[] = [
  { id: "map", icon: Map, index: "01", labelKey: "nav.map", descKey: "feat.map.desc" },
  { id: "routes", icon: Route, index: "02", labelKey: "nav.routes", descKey: "feat.routes.desc" },
  { id: "booking", icon: BedDouble, index: "03", labelKey: "nav.booking", descKey: "feat.booking.desc" },
  { id: "ai", icon: Sparkles, index: "04", labelKey: "nav.ai", descKey: "feat.ai.desc" },
];

const RULES = ["rules.trail", "rules.waste", "rules.wildlife", "rules.group"] as const;

const REGION_PLACE_IDS: Record<string, string> = {
  "almaty-zhetisu": "kolsai",
  akmola: "burabay",
  east: "katon",
  mangystau: "bozjyra",
  "turkestan-nature": "aksu",
};

export function CompactHome() {
  const { t, loc } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);
  const [open, setOpen] = useState<FeatureId | null>(null);
  const [regionTitle, setRegionTitle] = useState<string | null>(null);
  const setSelectedPlace = useMapModuleStore((s) => s.setSelectedPlace);
  const titleKey = open ? NAV.find((n) => n.id === open)?.labelKey ?? "" : "";

  const openRegion = (regionId: string, title: string) => {
    const placeId = REGION_PLACE_IDS[regionId];
    if (placeId) setSelectedPlace(placeId);
    setRegionTitle(title);
    setOpen("map");
  };

  return (
    <div className="min-h-[100dvh] bg-[#E7E1D4] text-[#1C2416]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#1C3A2E]/95 text-[#F4EFE4] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <span className="font-display text-lg tracking-tight md:text-xl">
            Eco<span className="text-[#D6B98C]">Qazaqstan</span>
          </span>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {NAV.map(({ id, labelKey }) => (
              <button
                key={id}
                type="button"
                onClick={() => setOpen(id)}
                className={cn(
                  "text-sm tracking-wide transition",
                  open === id ? "text-[#D6B98C]" : "text-[#F4EFE4]/80 hover:text-white"
                )}
              >
                {t(labelKey)}
              </button>
            ))}
            <Link href="/rules" className="text-sm tracking-wide text-[#F4EFE4]/80 hover:text-white">
              {t("nav.rules")}
            </Link>
          </nav>
          <div className="flex items-center gap-1">
            {(["kk", "ru", "en"] as Locale[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                className={cn(
                  "px-2 py-1 text-[11px] font-semibold uppercase tracking-wider",
                  locale === l ? "bg-[#D6B98C] text-[#1C3A2E]" : "text-[#F4EFE4]/70 hover:text-white"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="relative min-h-[78vh] bg-[#1C3A2E] text-[#F4EFE4]">
        <SafeImage
          src={HERO_IMAGE}
          alt="Kazakhstan"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C3A2E] via-[#1C3A2E]/70 to-[#1C3A2E]/10" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-8 pt-16 md:px-6 md:pb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6B98C]">
            {t("hero.kicker")}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-6xl leading-[0.9] md:text-8xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-xl font-display text-2xl leading-snug text-[#F4EFE4] md:text-3xl">
            {t("hero.subtitle")}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F4EFE4]/80 md:text-base">
            {t("hero.purpose")}
          </p>
        </div>
      </section>

      <section className="border-y border-[#1C3A2E]/15 bg-[#F4EFE4]">
        <div className="mx-auto grid max-w-6xl md:grid-cols-4">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setOpen(item.id)}
                className="group flex flex-col items-start gap-3 border-[#1C3A2E]/10 px-5 py-6 text-left transition hover:bg-[#1C3A2E] hover:text-[#F4EFE4] md:border-l md:first:border-l-0"
              >
                <span className="flex w-full items-center justify-between text-[11px] tracking-[0.2em] text-[#1C3A2E]/45 group-hover:text-[#D6B98C]">
                  {item.index}
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-display text-2xl">{t(item.labelKey)}</span>
                <span className="text-sm leading-snug text-[#1C3A2E]/70 group-hover:text-[#F4EFE4]/75">
                  {t(item.descKey)}
                </span>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider">
                  {t("common.open")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <section className="relative overflow-hidden border border-[#1C3A2E]/15 bg-[#F4EFE4]">
          <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#D6B98C]/30" />
          <div className="relative p-6 md:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#61735D]">
              EcoQazaqstan
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight md:text-4xl">
              {t("eco.title")}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#1C2416]/70 md:text-base">
              {t("eco.intro")}
            </p>
            <div className="mt-8 grid gap-px overflow-hidden border border-[#1C3A2E]/10 bg-[#1C3A2E]/10 md:grid-cols-3">
              {([
                ["eco.importance.title", "eco.importance.text", "01"],
                ["eco.goal.title", "eco.goal.text", "02"],
                ["eco.action.title", "eco.action.text", "03"],
              ] as const).map(([titleKey, textKey, index]) => (
                <article key={titleKey} className="bg-[#F4EFE4] p-5 md:p-6">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#61735D]">{index}</span>
                  <h3 className="mt-3 font-display text-xl">{t(titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C2416]/65">{t(textKey)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 flex flex-col gap-6 border border-[#1C3A2E]/15 bg-[#F4EFE4] px-5 py-6 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">{t("section.rules")}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {RULES.map((key) => (
                <li key={key} className="text-sm text-[#1C2416]/80">
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/rules"
            className="inline-flex shrink-0 items-center gap-1 bg-[#1C3A2E] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4EFE4]"
          >
            {t("rules.open")}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-3xl md:text-4xl">{t("section.destinations")}</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-6">
            {ECO_REGIONS.map((region, i) => (
              <button
                key={region.id}
                type="button"
                onClick={() => openRegion(region.id, loc(region.name))}
                className={cn(
                  "group relative overflow-hidden text-left",
                  i === 0
                    ? "min-h-[280px] md:col-span-4 md:min-h-[380px]"
                    : "min-h-[200px] md:col-span-2"
                )}
              >
                <SafeImage
                  src={region.image}
                  alt={loc(region.name)}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C3A2E]/85 via-[#1C3A2E]/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-2xl text-white">{loc(region.name)}</p>
                  <p className="mt-1 text-xs text-white/80">{loc(region.highlights)}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3A2E] px-4 py-10 text-center text-[#F4EFE4]">
        <p className="font-display text-xl md:text-2xl">{t("footer.slogan")}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs uppercase tracking-[0.16em] text-[#D6B98C]">
          <span>{t("footer.hospitable")}</span>
          <span>{t("footer.safe")}</span>
          <span>{t("footer.green")}</span>
        </div>
      </footer>

      <Dialog
        open={open !== null}
        onOpenChange={(v) => {
          if (!v) {
            setOpen(null);
            setRegionTitle(null);
          }
        }}
      >
        <DialogContent
          className={cn(
            "z-[200] max-h-[90vh] overflow-hidden rounded-none border-0 bg-[#F4EFE4] p-0",
            open === "map" && "w-[min(96vw,920px)] max-w-none"
          )}
        >
          <div className="border-b border-[#1C3A2E]/10 px-6 py-4">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl text-[#1C3A2E]">
                {regionTitle ?? (titleKey ? t(titleKey) : "")}
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className="max-h-[calc(90vh-80px)] overflow-y-auto px-6 pb-6">
            {open && <FeaturePanel id={open} />}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
