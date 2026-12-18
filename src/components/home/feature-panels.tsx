"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";
import { LocalStaysPanel } from "@/components/booking/local-stays-panel";
import { LoadingState } from "@/components/shared/loading-state";

const MapModule = dynamic(
  () => import("@/modules/map").then((m) => m.MapModule),
  {
    ssr: false,
    loading: () => <LoadingState label="Loading map…" />,
  }
);

const AiAssistantModule = dynamic(
  () => import("@/modules/ai").then((m) => m.AiAssistantModule),
  { ssr: false, loading: () => <LoadingState label="AI…" /> }
);

const RoutesModule = dynamic(
  () => import("@/modules/routes").then((m) => m.RoutesModule),
  {
    ssr: false,
    loading: () => <LoadingState label="Loading routes…" />,
  }
);

export type FeatureId = "map" | "routes" | "booking" | "ai";

export function FeaturePanel({ id }: { id: FeatureId }) {
  if (id === "map") return <MapModule variant="embedded" />;
  if (id === "routes") return (
    <div className="max-h-[60vh] overflow-y-auto">
      <RoutesModule variant="embedded" showPlanner={false} compact />
    </div>
  );
  if (id === "booking") return <BookingPanel />;
  return <AiPanel />;
}

function BookingPanel() {
  const { t } = useTranslation();
  return (
    <div className="max-h-[60vh] overflow-y-auto space-y-3">
      <LocalStaysPanel />
      <Link href="/booking" className="block text-center text-sm font-semibold text-heritage hover:underline">
        {t("booking.title")} →
      </Link>
    </div>
  );
}

function AiPanel() {
  const { t } = useTranslation();
  return (
    <div className="space-y-2">
      <AiAssistantModule compact />
      <Link href="/assistant" className="text-xs font-semibold text-heritage underline">
        {t("ai.title")} →
      </Link>
    </div>
  );
}
