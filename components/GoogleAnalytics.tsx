"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const id = "G-S410KP4B9T";
type EventName =
  | "reservation_click"
  | "phone_click"
  | "line_click"
  | "reservation_request"
  | "contact_inquiry";
function permitted() {
  return (
    ["yanlongphuket.com", "www.yanlongphuket.com"].includes(
      location.hostname,
    ) &&
    !Reflect.get(window, "ga-disable-" + id) &&
    navigator.doNotTrack !== "1" &&
    !Reflect.get(navigator, "globalPrivacyControl")
  );
}
export function track(name: EventName) {
  if (permitted())
    Reflect.get(window, "gtag")?.("event", name, { send_to: id });
}
export function GoogleAnalytics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!permitted()) return;
    setEnabled(true);
    function onClick(event: MouseEvent) {
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || event.defaultPrevented) return;
      if (link.protocol === "tel:") track("phone_click");
      else if (["line.me", "page.line.me", "lin.ee"].includes(link.hostname))
        track("line_click");
      else if (
        link.origin === location.origin &&
        /^\/(th\/)?reserve\/?$/.test(link.pathname)
      )
        track("reservation_click");
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  if (!enabled) return null;
  return (
    <>
      <Script id="google-analytics" strategy="afterInteractive">{`
      window.dataLayer=window.dataLayer||[];
      function gtag(){dataLayer.push(arguments);}
      gtag('js',new Date());
      gtag('config','${id}');
    `}</Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
    </>
  );
}
