import { ReactNode } from "react";
import { Container } from "@/components/container";

/** Interior page header: one large heading and a lead. Nothing else. */
export function PageHero({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section>
      <Container className="pt-16 pb-8 md:pt-28 md:pb-12">
        <h1 className="display-lg max-w-[15ch]">{title}</h1>
        {intro && <div className="lead mt-8 max-w-[54ch]">{intro}</div>}
        {children}
      </Container>
    </section>
  );
}
