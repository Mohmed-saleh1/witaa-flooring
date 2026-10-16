import type { Metadata } from "next";
import { about, brand } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container, SectionLabel } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "عن وِطاء",
  description: "وِطاء حلول أرضيات للمساحات المختلفة. مادة، ووظيفة، وفهم للمكان.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <Container>
          <SectionLabel>
            <span className="text-taupe">{brand.descriptor}</span>
          </SectionLabel>
          <h1 className="max-w-3xl text-4xl font-medium leading-snug md:text-6xl">{brand.slogan}</h1>
          <p className="mt-6 max-w-2xl text-lg text-ivory/80">{about.lead}</p>
        </Container>
      </section>
      <Container className="grid gap-12 py-16 md:py-24">
        {about.sections.map((section) => (
          <section key={section.title} className="grid gap-4 border-t border-border pt-8 md:grid-cols-[12rem_1fr]">
            <h2 className="text-2xl font-medium">{section.title}</h2>
            <p className="max-w-2xl text-lg text-muted">{section.body}</p>
          </section>
        ))}
        <Button href="/contact" className="w-fit">
          تواصل معنا
        </Button>
      </Container>
    </>
  );
}
