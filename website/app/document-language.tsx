"use client";
import { usePathname } from "next/navigation";

export function DocumentLanguage({children}:{children:React.ReactNode}) {
  const path = usePathname() || "/";
  return <html lang={path === "/hu" || path.startsWith("/hu/") ? "hu" : "en"}>{children}</html>;
}
