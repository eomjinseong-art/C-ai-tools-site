"use client";

import { usePathname } from "next/navigation";
import { TrafficLightPromo } from "@/components/TrafficLightPromo";

export function TrafficLightPromoSlot() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <TrafficLightPromo />;
}
