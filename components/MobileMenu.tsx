"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/lib/content";

export function MobileMenu({ thai = false }: { thai?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={thai ? "เปิดเมนู" : "Open menu"}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
      >
        <Menu aria-hidden />
      </button>
      <dialog
        ref={ref}
        id="mobile-nav"
        onClose={() => setOpen(false)}
        aria-label={thai ? "เมนูหลัก" : "Navigation"}
      >
        <div className="container-maison">
          <div className="nav-top">
            <Link onClick={close} href={thai ? "/th" : "/"}>
              <Image
                src="/yan-long-logo.png"
                alt="Yan Long"
                width={158}
                height={40}
              />
            </Link>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label={thai ? "ปิดเมนู" : "Close menu"}
            >
              <X aria-hidden />
            </button>
          </div>
          {navigation(thai).map(({ label, href }, i) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="nav-row"
              aria-current={
                path === href || (href === "/blog" && path.startsWith("/blog/"))
                  ? "page"
                  : undefined
              }
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {label}
              <ArrowRight aria-hidden />
            </Link>
          ))}
          <Link
            className="btn btn-g"
            onClick={close}
            href={thai ? "/th/reserve" : "/reserve"}
          >
            {thai ? "จองโต๊ะ" : "Reserve a table"}
          </Link>
          <div className="quick">
            <a href="tel:+66611729697">{thai ? "โทร" : "Call"}</a>
            <a href="https://line.me/R/ti/p/@yanlong">LINE</a>
          </div>
          <p>
            Royal Phuket City Hotel · 11:00–22:00
            <br />
            061-172-9697
          </p>
        </div>
      </dialog>
    </>
  );
}
