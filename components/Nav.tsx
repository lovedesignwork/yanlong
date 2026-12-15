import { Language } from "./Language";
import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/lib/content";
import { MobileMenu } from "@/components/MobileMenu";

export function Nav({thai=false}:{thai?:boolean}) {
  return (
    <nav
      style={{
        padding: "20px 0",
        borderBottom: "1px solid var(--line)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 4px 18px rgba(33,28,26,0.05)",
        background: "rgba(245,239,227,0.95)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div
        className="container-maison"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,auto) 1fr auto",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* ============ LEFT — LOGO ============ */}
        <Link
          href={thai?"/th":"/"}
          aria-label="Yan Long — Home"
          style={{
            display: "block",
            lineHeight: 0,
            justifySelf: "start",
          }}
        >
          <Image
            src="/yan-long-logo.png"
            alt="Yan Long Chinese Restaurant"
            width={1024}
            height={256}
            priority
            style={{
              height: "auto",
              maxWidth: "min(44vw,192px)",
              width: "auto",
              display: "block",
            }}
          />
        </Link>

        {/* ============ MIDDLE — MENU ============ */}
        <div
          className="nav-links"
          style={{
            display: "flex",
            gap: 21,
            justifyContent: "center",
            justifySelf: "center",
          }}
        >
          {navigation(thai).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "var(--ink-soft)",
                transition: "color 200ms",
                fontWeight: 500,
              }}
              className="hover-aubergine"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* ============ RIGHT — RESERVE + MOBILE TOGGLE ============ */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            justifySelf: "end",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Language thai={thai}/>
          <Link href={thai?"/th/reserve":"/reserve"} className="btn btn-p nav-reserve">
            {thai?"จองโต๊ะ":"Reserve"}
          </Link>
          <MobileMenu thai={thai} />
        </div>
      </div>

      <style>{`
        .hover-aubergine:hover { color: var(--aubergine) !important; }
      `}</style>
    </nav>
  );
}
