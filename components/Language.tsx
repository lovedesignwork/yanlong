"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages, thaiPath } from "@/lib/pages";

export function Language({ thai }: { thai: boolean }) {
  const path = usePathname();
  const other = thai
    ? path.slice(3) || "/"
    : thaiPath(pages[path] ? path : "/");
  return (
    <Link
      className="language"
      href={other}
      lang={thai ? "en" : "th"}
      hrefLang={thai ? "en" : "th"}
    >
      {thai ? "EN" : "ไทย"}
    </Link>
  );
}
