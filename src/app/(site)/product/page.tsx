import type { Metadata } from "next";
import { Section } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { featureGroups } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product",
  path: "/product",
  description:
    "What Ivren does: carries messages over 24 transports, tests a change on recorded traffic, maps every interface, and takes over from an existing engine one interface at a time.",
});

export default function ProductPage() {
  return (
    <>
      <PageHero
        title="Everything it does."
        intro={
          <>
            Ivren is <strong>one app: the console and the engine.</strong> Where
            something is built but hasn&rsquo;t met the real thing yet, this
            page says so.
          </>
        }
      />

      {featureGroups.map((group) => (
        <Section key={group.key} id={group.key} className="scroll-mt-16 lg:!py-24">
          <h2 className="display-md">{group.title}</h2>
          <p className="lead mt-5 max-w-[56ch]">{group.summary}</p>
          <div className="mt-12 grid gap-x-12 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <div key={item.name}>
                <h3 className="text-xl leading-snug tracking-[-0.03em] text-ink">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-pretty text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      ))}

      <Section className="lg:!py-32">
        <h2 className="display-lg max-w-[14ch]">Try it on your own exports.</h2>
        <p className="lead mt-7">Or start with the sample data. It&rsquo;s in the app.</p>
        <Button href="/download" className="mt-8">
          Get Ivren for Windows
        </Button>
      </Section>
    </>
  );
}
