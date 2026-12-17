"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

export function FooterMeta() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setYear(new Date().getFullYear()),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <span className="footer__copyright" suppressHydrationWarning>
      © {year} Vansh Baghel. All rights reserved.
    </span>
  );
}

export function LocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="footer__time" suppressHydrationWarning>
      Local time · {time} IST
    </span>
  );
}
