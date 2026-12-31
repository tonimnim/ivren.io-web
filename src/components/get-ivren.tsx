import { Button } from "@/components/button";
import { linuxDeb, artifactHref, windowsInstaller } from "@/lib/releases";

/**
 * The two ways in. Once the builds are published Windows downloads directly;
 * Linux has two files, so it opens them on the Download page.
 */
export function GetIvren() {
  const windows = artifactHref(windowsInstaller.file);
  const linux = artifactHref(linuxDeb.file);

  return (
    <>
      <Button href={windows ?? "/download"} plain={windows !== null}>
        {windows ? "Download for Windows" : "Get Ivren for Windows"}
      </Button>
      <Button href="/download#linux" variant="secondary">
        {linux ? "Download for Linux" : "Get Ivren for Linux"}
      </Button>
    </>
  );
}
