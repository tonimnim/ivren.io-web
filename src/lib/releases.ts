import { company } from "@/lib/company";

/**
 * What a hospital downloads. On Windows, the desktop app: the console and the
 * engine in one, as a per-user installer and as an MSI for managed
 * deployment. On a Linux server, the ivren-engine package, named as
 * deploy/linux/build.py names it.
 *
 * Only builds that have been installed and run are artifacts. The rest are
 * listed as coming soon, never as available.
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
  {
    file: `ivren-engine_${company.version}.0_amd64.deb`,
    label: "Linux server .deb",
    detail: "Debian and Ubuntu servers, x64, under systemd",
  },
  {
    file: `ivren-engine-${company.version}.0-1.x86_64.rpm`,
    label: "Linux server .rpm",
    detail: "RHEL, Rocky and AlmaLinux servers, x64, under systemd",
  },
];

/** Builds that have not been run yet. */
export const comingSoon: { label: string; detail: string }[] = [
  { label: "macOS", detail: "The desktop app as a .dmg" },
  { label: "Linux desktop", detail: "The desktop app as .deb, .rpm and AppImage" },
  {
    label: "Container",
    detail: "The engine as an image, with a Helm chart for Kubernetes",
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

export const linuxRequestHref = `mailto:${company.email}?subject=${encodeURIComponent(
  `Ivren ${company.version} Linux server package request`,
)}`;
