import Link from "next/link";
import { DetailBand, DetailCta, DetailFacts, DetailHero, Eyebrow, ResourceCard } from "@/components/catalog/detail";
import { Gallery } from "@/components/catalog/gallery";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { features } from "@/content/site";
import { siteUrl, whatsappHref } from "@/lib/format";
import { firstImage, isVideoSrc } from "@/lib/media";
import { ar } from "@/lib/text";
import type { PublicProject, PublicSettings } from "@/lib/types";

export function ProjectView({ project, settings }: { project: PublicProject; settings: PublicSettings }) {
  const name = ar(project.name);
  const place = ar(project.location);
  const kind = ar(project.projectType);
  const cover = firstImage(project.images);
  const hasVideo = project.images.some((item) => isVideoSrc(item.src));
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالحديث عن مشروع مشابه لـ: ${name}`,
    `${siteUrl()}/projects/${project.slug}`,
  ]);
  const consultHref = "/contact?intent=consult";

  return (
    <article>
      <DetailHero
        image={cover?.src}
        alt={ar(cover?.alt, name)}
        slug={project.slug}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/projects", label: "المشاريع" },
          { label: name },
        ]}
        kicker="مشروع منفّذ"
        title={name}
        lede={ar(project.description)}
        actions={
          <>
            <Button href={whatsapp ?? "#request"} variant="inverse">
              {whatsapp ? "تحدث عن مشروع مشابه" : "أرسل بياناتك"}
            </Button>
            <Button href={consultHref} variant="inverseOutline">
              اطلب استشارة
            </Button>
          </>
        }
      />
      <DetailFacts
        items={[
          { label: "النوع", value: kind },
          { label: "الموقع", value: place },
          {
            label: "المواد",
            value: project.products.length ? <span className="font-latin">{project.products.length}</span> : "تُذكر عند الطلب",
          },
          {
            label: "الحلول",
            value: project.solutions.length ? <span className="font-latin">{project.solutions.length}</span> : "حسب المساحة",
          },
        ]}
      />

      {project.images.length > 1 || hasVideo ? (
        <Container className="py-14 md:py-20">
          <Eyebrow>{hasVideo ? "الصور والفيديو" : "الصور"}</Eyebrow>
          <h2 className="text-3xl font-medium">من تنفيذ المشروع</h2>
          <div className="mt-8">
            <Gallery
              images={project.images}
              name={name}
              slug={project.slug}
              controls
              frameClassName="min-h-[22rem] md:min-h-[34rem]"
            />
          </div>
        </Container>
      ) : null}

      {features.solutions && project.solutions.length ? (
        <DetailBand eyebrow="الحلول" title="المساحة التي خُدمت">
          <ul className="grid gap-8 md:grid-cols-2">
            {project.solutions.map((solution) => (
              <li key={solution.id}>
                <ResourceCard
                  href={`/solutions/${solution.slug}`}
                  slug={solution.slug}
                  image={solution.image}
                  kicker="حل"
                  title={ar(solution.name)}
                  body={ar(solution.description)}
                />
              </li>
            ))}
          </ul>
        </DetailBand>
      ) : null}

      {project.products.length ? (
        <DetailBand eyebrow="المواد" title="ما استُخدم في الأرضية" href="/products" action="كل المنتجات" surface>
          <ul className="grid gap-8 md:grid-cols-2">
            {project.products.map((product) => (
              <li key={product.id}>
                <ResourceCard
                  href={`/products/${product.slug}`}
                  slug={product.slug}
                  image={product.image}
                  kicker="مادة"
                  title={ar(product.name)}
                />
              </li>
            ))}
          </ul>
        </DetailBand>
      ) : null}

      <DetailCta
        kicker="الخطوة التالية"
        title="مشروع يشبه هذا؟"
        body={`أخبرنا عن المساحة والمدينة. نبدأ من تجربة ${name} في ${place}، ثم نحدد المادة والكمية.`}
        actions={
          <>
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                تحدث عن مشروع مشابه
              </Button>
            ) : null}
            <Link
              href={consultHref}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-ivory/40 px-5 text-sm text-ivory"
            >
              اطلب استشارة
            </Link>
          </>
        }
      >
        <InquiryForm
          intent="consult"
          title="أخبرنا عن مشروعك"
          intro={`الاسم والجوال يكفيان. اذكر إن كان الطلب قريبًا من ${name}. لا يتم الدفع داخل الموقع.`}
          messagePlaceholder={`المساحة، والمدينة، وما الذي يشبه ${name}`}
          columns
          className="field-wells"
        />
      </DetailCta>
    </article>
  );
}
