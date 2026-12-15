"use client";

import { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { CalendarDays } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { th } from "react-day-picker/locale";
import "react-day-picker/style.css";

export default function CalendarPicker({
  thai,
  value,
  min,
  onChange,
}: {
  thai: boolean;
  value: string;
  min: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const parse = (s: string) => new Date(s + "T12:00:00");
  const date = value ? parse(value) : undefined;
  const label = thai ? "วันที่" : "Date";
  return (
    <Popover.Root open={open} onOpenChange={setOpen} modal>
      <input type="hidden" name="date" value={value} />
      <Popover.Trigger
        type="button"
        className="control"
        aria-label={label + " " + value}
      >
        {date?.toLocaleDateString(thai ? "th-TH-u-ca-gregory" : "en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }) || label}
        <CalendarDays aria-hidden size={17} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={label}
          className="paper-pop date-pop"
          collisionPadding={10}
          sideOffset={5}
        >
          <DayPicker
            mode="single"
            required
            autoFocus
            locale={thai ? th : undefined}
            selected={date}
            defaultMonth={date}
            today={parse(min)}
            startMonth={parse(min)}
            disabled={{ before: parse(min) }}
            onSelect={(d) => {
              onChange(
                [
                  d.getFullYear(),
                  String(d.getMonth() + 1).padStart(2, "0"),
                  String(d.getDate()).padStart(2, "0"),
                ].join("-"),
              );
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
