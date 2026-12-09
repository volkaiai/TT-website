import Image from "next/image";

/** The TechToly wordmark. `tone="light"` is the white-"Toly" version for dark backgrounds. */
export function Logo({ tone = "dark", height = 28, priority }: { tone?: "dark" | "light"; height?: number; priority?: boolean }) {
  const src = tone === "light" ? "/brand/techtoly-logo-light.png" : "/brand/techtoly-logo.png";
  return <Image src={src} alt="TechToly" width={height * 4} height={height} priority={priority} style={{ height, width: "auto" }} />;
}
