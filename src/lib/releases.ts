import { company } from "@/lib/company";

/**
 * What a hospital downloads: the desktop app, which is the console and the
 * engine in one, built as a per-user installer and as an MSI for managed
 * deployment.
 *
 * Only published builds are artifacts. Ivren runs on Windows, macOS and
 * Linux; a platform whose build is not published yet is listed as coming
 * soon, never as available.
 */
export type Artifact = {
  file: string;
  label: string;
  detail: string;
};

export const artifacts: Artifact[] = [
  {
    file: `Ivren_${company.version}_x64-setup.exe`,
    label: "Windows installer",
    detail: "Installs for the signed-in user; no administrator rights",
  },
  {
    file: `Ivren_${company.version}_x64_en-US.msi`,
    label: "Windows MSI",
    detail: "For managed deployment across a fleet",
  },
];

/** Platforms Ivren supports whose builds are not published yet. */
export const comingSoon: { label: string; detail: string }[] = [
  { label: "macOS", detail: "The desktop app as a .dmg" },
  { label: "Linux desktop", detail: "The desktop app as .deb, .rpm and AppImage" },
  {
    label: "Linux server",
    detail:
      "The engine as an ivren-engine .deb or .rpm under systemd, or a container image with a Helm chart for Kubernetes",
  },
];

/** A published artifact's URL, or null while no public build exists. */
export function artifactHref(file: string): string | null {
  // Widened: `company` is `as const`, so its empty string is a literal type.
  const base: string = company.downloadUrl;
  return base ? `${base.replace(/\/+$/, "")}/${file}` : null;
}

/** Where an installer is asked for while no public build URL exists. */
export const installerRequestHref = `mailto:${company.email}?subject=${encodeURIComponent(
  `Ivren ${company.version} installer request`,
)}`;
