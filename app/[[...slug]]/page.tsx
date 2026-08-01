import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { routeKeys } from "@/lib/content";

export default async function CatchAllPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const raw = (await params).slug || [];
  const locale = raw[0] === "bn" ? "bn" : "en";
  const parts = locale === "bn" ? raw.slice(1) : raw;
  const path = `/${parts.join("/")}`.replace(/\/$/, "") || "/";
  const base = path.split("/").slice(0, 3).join("/") || "/";
  if (!routeKeys.has(path) && !routeKeys.has(base) && !path.startsWith("/events/") && !path.startsWith("/blog/") && !path.startsWith("/mentors/") && !path.startsWith("/apply/")) notFound();
  return <SiteShell path={path} locale={locale} />;
}
