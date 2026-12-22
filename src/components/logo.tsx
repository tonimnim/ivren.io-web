import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

/** One lockup, two sizes: the site header and footer, and the console rail. */
const SIZES = {
  header: {
    gap: "gap-2.5",
    mark: "h-8 w-8",
    word: "text-[1.375rem]",
  },
  // The console rail is 236px wide and its header only 56px tall, so the
  // lockup is fixed rather than fluid — it is wayfinding there, not brand.
  rail: {
    gap: "gap-2",
    mark: "h-7 w-7",
    word: "text-[1.25rem]",
  },
} as const;

export function Logo({
  className = "",
  size = "header",
  href = "/",
}: {
  className?: string;
  size?: keyof typeof SIZES;
  href?: string;
}) {
  const s = SIZES[size];

  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center ${s.gap} ${className}`}
      aria-label="Ivren home"
    >
      <Image
        src="/logo.png"
        alt=""
        width={60}
        height={60}
        priority
        className={s.mark}
      />
      <Wordmark className={s.word} />
    </Link>
  );
}
