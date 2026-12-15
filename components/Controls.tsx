"use client";
import * as Select from "@radix-ui/react-select";
import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { slots } from "@/lib/booking";

type Props = {
  name?: string;
  label: string;
  options: readonly string[];
  labels?: readonly string[];
  disabled?: boolean;
  blocked?: string[];
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
};
export function Choice({
  name,
  label,
  options,
  labels,
  disabled,
  blocked,
  value,
  onChange,
  placeholder,
}: Props) {
  return (
    <Select.Root
      name={name}
      value={value}
      disabled={disabled}
      onValueChange={onChange}
      defaultValue={placeholder ? undefined : options[0]}
    >
      <Select.Trigger aria-label={label} className="control">
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <ChevronDown size={15} aria-hidden />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="paper-pop choices"
          position="popper"
          sideOffset={5}
          collisionPadding={10}
        >
          <Select.Viewport>
            {options.map((item, i) => (
              <Select.Item
                className="option"
                key={item}
                value={item}
                disabled={blocked?.includes(item)}
              >
                <Select.ItemText>{labels?.[i] || item}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={16} aria-hidden />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export function Time({ thai, earliest }: { thai: boolean; earliest: string }) {
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const hours = Array.from(new Set(slots.map((s) => s.slice(0, 2))));
  const valid = slots.filter((s) => s > earliest);
  const hh = valid.some((s) => s.startsWith(hour)) ? hour : "";
  const mm = valid.includes(hh + ":" + minute) ? minute : "";
  return (
    <div className="time">
      <Choice
        label={thai ? "ชั่วโมง" : "Hour"}
        placeholder="HH"
        options={hours}
        value={hh}
        onChange={(h) => {
          setHour(h);
          setMinute("");
        }}
        blocked={hours.filter((h) => !valid.some((s) => s.startsWith(h)))}
      />
      <Choice
        label={thai ? "นาที" : "Minute"}
        placeholder="MM"
        options={["00", "30"]}
        disabled={!hh}
        value={mm}
        onChange={setMinute}
        blocked={["00", "30"].filter((m) => !valid.includes(hh + ":" + m))}
      />
      <input name="time" type="hidden" value={hh && mm ? hh + ":" + mm : ""} />
    </div>
  );
}
export function Guests({ thai }: { thai: boolean }) {
  const [n, setN] = useState("2");
  const step = (v: number) =>
    setN(String(Math.max(1, Math.min(100, Number(n) + v))));
  return (
    <div className="stepper">
      <input
        name="guests"
        required
        inputMode="numeric"
        role="spinbutton"
        aria-label={thai ? "จำนวนคน" : "Guests"}
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={n ? +n : undefined}
        value={n}
        onChange={(e) => {
          if (/^\d{0,3}$/.test(e.target.value)) setN(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            step(e.key === "ArrowUp" ? 1 : -1);
          }
        }}
      />
      <button
        type="button"
        disabled={+n >= 100}
        aria-label={thai ? "เพิ่มคน" : "Add guest"}
        onClick={() => step(1)}
      >
        <ChevronUp aria-hidden size={16} />
      </button>
      <button
        type="button"
        disabled={+n <= 1}
        aria-label={thai ? "ลดคน" : "Remove guest"}
        onClick={() => step(-1)}
      >
        <ChevronDown aria-hidden size={16} />
      </button>
    </div>
  );
}
