import { ArbyHelp } from "@/components/arby/help-panel";
import { CategoryProvider } from "@/components/category-context";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/home/hero";
import { StageStrip } from "@/components/home/stage-strip";
import { Quiet } from "@/components/home/quiet";
import { Vendors } from "@/components/home/vendors";
import { Pricing } from "@/components/home/pricing";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { STAGES } from "@/content/stages";
import { StructuredData } from "@/components/structured-data";
import { FAQS } from "@/content/faq";
import { TIERS } from "@/content/pricing";
import { APP, SITE } from "@/content/site";
import { siteUrl } from "@/lib/seo";

export default function Home() {
  return (
    <CategoryProvider>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              "@id": siteUrl("/#software"),
              name: "Arbour",
              url: siteUrl("/"),
              description: SITE.introduction,
              applicationCategory: "BusinessApplication",
              applicationSubCategory: "Wedding CRM",
              operatingSystem: "Web browser",
              inLanguage: "en-AU",
              countriesSupported: "AU",
              publisher: { "@id": siteUrl("/#organization") },
              featureList: TIERS[0].features.join("; "),
              screenshot: STAGES.map((stage) => siteUrl(stage.capture.src)),
              softwareHelp: { "@type": "WebPage", url: APP.help },
              offers: TIERS.flatMap((tier) =>
                tier.price
                  ? [
                      {
                        "@type": "Offer",
                        name: `${tier.name} monthly`,
                        description: "Monthly subscription, including GST.",
                        price: tier.price.monthly,
                        priceCurrency: "AUD",
                        url: siteUrl("/#pricing"),
                      },
                    ]
                  : [],
              ),
            },
            {
              "@type": "FAQPage",
              "@id": siteUrl("/#faq"),
              mainEntity: FAQS.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
      <SiteNav />
      <main id="main">
        <Hero />
        <StageStrip />
        <Quiet />
        <Vendors />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter home />
      <ArbyHelp />
    </CategoryProvider>
  );
}
