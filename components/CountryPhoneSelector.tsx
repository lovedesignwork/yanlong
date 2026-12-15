"use client";

import { useRef, useState } from "react";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumber,
  type Country,
} from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import * as Popover from "@radix-ui/react-popover";
import { ChevronDown } from "lucide-react";

export default function CountryPhoneSelector({
  thai,
  defaultCountry = "TH",
  required = true,
}: {
  thai: boolean;
  defaultCountry?: Country;
  required?: boolean;
}) {
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [number, setNumber] = useState("");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const Flag = flags[country];
  const names = new Intl.DisplayNames([thai ? "th" : "en"], { type: "region" });
  const en = new Intl.DisplayNames(["en"], { type: "region" });
  const options = getCountries().filter((c) =>
    (names.of(c) + " " + en.of(c) + " " + c + " +" + getCountryCallingCode(c))
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const parsed = parsePhoneNumber(number, country);
  const label = thai ? "รหัสประเทศ" : "Country calling code";
  return (
    <div className="phone-entry">
      <input
        name="phone"
        type="hidden"
        value={parsed?.isValid() ? parsed.number : ""}
      />
      <Popover.Root
        modal
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          setSearch("");
        }}
      >
        <Popover.Trigger
          type="button"
          aria-label={
            label +
            " " +
            names.of(country) +
            " +" +
            getCountryCallingCode(country)
          }
        >
          {Flag && <Flag title={country} />}+{getCountryCallingCode(country)}
          <ChevronDown size={15} aria-hidden />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            ref={ref}
            className="paper-pop countries"
            aria-label={label}
            collisionPadding={10}
            sideOffset={5}
            onKeyDown={(e) => {
              if (!["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) return;
              const list = Array.from(ref.current!.querySelectorAll("button"));
              const i = list.indexOf(
                document.activeElement as HTMLButtonElement,
              );
              if (e.key === "Enter") {
                if (i < 0) {
                  e.preventDefault();
                  list[0]?.click();
                }
                return;
              }
              e.preventDefault();
              if (i === 0 && e.key === "ArrowUp")
                ref.current?.querySelector("input")?.focus();
              else
                list[
                  Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1))
                ]?.focus();
            }}
          >
            <input
              type="search"
              aria-label={label}
              placeholder={thai ? "ค้นหาประเทศหรือรหัส" : "Country or code"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {options.map((c) => {
              const Icon = flags[c];
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={country === c}
                  onClick={() => {
                    setCountry(c);
                    setOpen(false);
                  }}
                >
                  {Icon && <Icon title={c} />} {names.of(c)} +
                  {getCountryCallingCode(c)}
                </button>
              );
            })}
            {!options.length && (
              <p role="status">{thai ? "ไม่พบประเทศ" : "No matches"}</p>
            )}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      <input
        type="tel"
        aria-label={thai ? "เบอร์โทร" : "Phone"}
        autoComplete="tel"
        required={required}
        value={number}
        placeholder={thai ? "เบอร์โทร" : "Phone number"}
        onChange={(e) => {
          const raw = e.target.value;
          const intl = raw.trim().startsWith("+")
            ? parsePhoneNumber(raw)
            : undefined;
          if (intl?.country && intl.isValid()) {
            setCountry(intl.country);
            setNumber(intl.formatNational());
          } else setNumber(raw);
        }}
      />
    </div>
  );
}
