import { Container } from "@/components/container";
import { NewsletterSignup } from "@/components/newsletter-signup";

/** The last thing on every page: release notes by email. */
export function PreFooterCta() {
  return (
    <section>
      <Container className="py-16 md:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <h2 className="display-sm">Get the release notes.</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              An email when a version ships, saying what changed. A handful a
              year.
            </p>
          </div>
          <div className="w-full lg:w-[26rem] lg:shrink-0">
            <NewsletterSignup />
          </div>
        </div>
      </Container>
    </section>
  );
}
