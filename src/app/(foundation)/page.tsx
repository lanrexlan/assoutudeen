import Link from "next/link";
import {
  BookOpenText,
  GraduationCap,
  HandHeart,
  HeartPulse,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { ArabicQuote } from "@/components/ui/arabic-quote";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Medallion } from "@/components/ui/ornament";
import { Section, SectionHeading } from "@/components/ui/section";
import { Hero } from "@/components/site/hero";
import { EventBanner } from "@/components/site/event-notice";
import { StructureDiagram } from "@/components/site/structure-diagram";
import { TestimonyWall } from "@/components/site/testimony-wall";
import { getSiteContext } from "@/lib/site-context";
import { REGISTRATION } from "@/lib/organisation";
import {
  VERIFIED_TOTAL_KOBO,
  YEAR_RANGE,
  YEAR_TOTALS,
  YEARS_COVERED,
} from "@/lib/impact";
import { VERSES } from "@/lib/verses";
import { BOOK } from "@/lib/book";
import { siteConfig } from "@/lib/sites";
import { formatKobo } from "@/payload/fields/money";

/**
 * The foundation homepage. Order follows docs/03: hero, proof, what we do,
 * the empowerment fund, the book, the family of organisations, and the
 * newsletter. Sections that need supplied content (recent articles,
 * testimonials) arrive with that content rather than as empty shells.
 */
export default async function FoundationHomePage() {
  const { href } = await getSiteContext("foundation");

  const work = [
    {
      icon: HeartPulse,
      title: "Prophetic medicine",
      body: "Around forty-five remedies from the Qur'an and the Sunnah, each traced to its evidence and its classical commentary.",
      href: "/prophetic-medicine",
    },
    {
      icon: HandHeart,
      title: "The empowerment fund",
      body: "A standing monthly circle that meets medical and financial need. Impact reported by category, never by name.",
      href: "/empowerment",
    },
    {
      icon: GraduationCap,
      title: "Dawah education",
      body: "Classes Friday to Sunday in Ede — Tafsir, Hadith, Prophetic Medicine, Fiqh and more. Free and open.",
      href: `https://${siteConfig.dawah.hostname}`,
    },
    {
      icon: BookOpenText,
      title: "The book",
      body: `${BOOK.title} — ${BOOK.pages} pages, referenced chapter by chapter.`,
      href: "/shop",
    },
  ];

  return (
    <>
      <Hero donateHref={href("/donate")} workHref={href("/prophetic-medicine")} />

      {/* Renders only while the gathering is still ahead; it takes itself down
          the day after. */}
      <EventBanner />

      {/* --- Proof bar: real, published numbers only -------------------- */}
      <section className="relative border-b border-chalk-dark bg-white">
        <Container>
          <dl className="grid grid-cols-2 divide-chalk-dark sm:grid-cols-4 sm:divide-x">
            {[
              {
                value: formatKobo(VERIFIED_TOTAL_KOBO),
                /* Derived from the data, never typed. This read "2023–2025"
                   while showing the seven-year total — the label had been left
                   behind when the earlier years were added, so the homepage's
                   most prominent number sat under the wrong span of years. */
                label: `Accounted for, ${YEAR_RANGE.replace(" and ", "–")}`,
              },
              {
                /* Not a beneficiary count: the foundation reports by category
                   and anonymously, and that figure was removed from the rest of
                   the site. This is a fact the site does publish. */
                value: `${BOOK.remedies}`,
                label: "Remedies traced to their evidence",
              },
              { value: "7", label: "Regular classes, Friday to Sunday" },
              {
                value: REGISTRATION.incorporatedOnDisplay.slice(-4),
                label: "Registered with the CAC",
              },
            ].map((stat) => (
              <div key={stat.label} className="reveal px-2 py-8 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-2xl text-oxblood sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-xs leading-snug text-charcoal-muted sm:text-sm">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* --- What we do -------------------------------------------------- */}
      <Section band="top" tone="chalk" size="lg" ornament>
        <SectionHeading
          kicker="What we do"
          title="Four kinds of work, one intention"
          standfirst="To seek healing in what Allah has provided, and to carry the weight for those who cannot carry it alone."
        />

        <div className="mt-8 grid sm:mt-12 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {work.map(({ icon: Icon, ...item }) => (
            <Card key={item.title} variant="seal" className="feature-card reveal items-center">
              <Medallion className="mx-auto">
                <Icon aria-hidden="true" className="size-6" />
              </Medallion>
              <CardTitle className="mt-1">{item.title}</CardTitle>
              <CardDescription>{item.body}</CardDescription>
              <Link
                href={item.href.startsWith("https://") ? item.href : href(item.href)}
                className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-oxblood underline-offset-4 hover:underline"
              >
                Read more
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* --- Transparency ------------------------------------------------ */}
      <Section band="top" bloom tone="ink" size="lg" ornament>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="reveal">
            <SectionHeading
              align="start"
              tone="dark"
              kicker="Accountability"
              title="Every naira, on the record"
              standfirst={`${YEARS_COVERED} years of giving, published year by year, and broken down in full from 2023. What we report is what we file.`}
            />
            <p className="mt-6 max-w-xl leading-relaxed text-chalk/80">
              Our constitution binds every naira to the objects the foundation was
              registered for. The accounts are audited by independent auditors each
              year and filed with the Corporate Affairs Commission, and zakat is held
              as its own fund with its own rules.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="donate" size="lg">
                <Link href={href("/about/accountability")}>See the accounts</Link>
              </Button>
              <Button asChild variant="ghostLight" size="lg">
                <Link href={href("/donate")}>Give with confidence</Link>
              </Button>
            </div>
          </div>

          <ul className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {YEAR_TOTALS.map((year) => (
              <li
                key={year.year}
                className="flex items-baseline justify-between gap-4 rounded-lg border border-white/12 bg-ink-raised p-5"
              >
                <span className="font-display text-xl text-white">{year.year}</span>
                <span className="text-right">
                  <span className="block font-display text-2xl text-apricot">
                    {formatKobo(year.totalKobo)}
                  </span>
                  <span className="text-xs text-chalk/60">
                    {year.hasReportPage ? "reported by category" : "on record"}
                  </span>
                </span>
              </li>
            ))}
            <li className="flex items-baseline justify-between gap-4 rounded-lg border border-apricot/40 bg-apricot/10 p-5">
              <span className="font-display text-xl text-white">Total</span>
              <span className="font-display text-2xl text-apricot">
                {formatKobo(VERIFIED_TOTAL_KOBO)}
              </span>
            </li>
          </ul>
        </div>
      </Section>

      {/* --- The empowerment fund ---------------------------------------- */}
      <Section band="top" tone="white" size="lg">
        <SectionHeading
          kicker="The empowerment fund"
          title="A standing circle, month after month"
          standfirst="Most of what we do runs through a monthly contribution fund that meets need as it arises. A public appeal is opened only now and then, when a case calls for more than the fund can carry."
        />

        <div className="mt-8 grid sm:mt-12 gap-6 lg:grid-cols-3">
          {[
            {
              icon: HandHeart,
              title: "Join the fund",
              body: "A monthly pledge, by bank transfer. Give what is steady rather than what is dramatic.",
              cta: "Join the fund",
              href: "/empowerment/join",
              primary: true,
            },
            {
              icon: ShieldCheck,
              title: "Request assistance",
              body: "One confidential form. Health information is treated as the sensitive data it is, and nobody is named without separate written consent.",
              cta: "Request assistance",
              href: "/empowerment/request",
            },
            {
              icon: ScrollText,
              title: "See where it went",
              body: "Annual reports by category — how many children back in school, how many treatments met, what was left over.",
              cta: "Read the reports",
              href: "/impact",
            },
          ].map(({ icon: Icon, ...item }) => (
            <Card key={item.title} className="reveal">
              <Medallion tone={item.primary ? "accent" : "outline"}>
                <Icon aria-hidden="true" className="size-6" />
              </Medallion>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.body}</CardDescription>
              <Button
                asChild
                variant={item.primary ? "primary" : "secondary"}
                className="mt-auto self-start"
              >
                <Link href={href(item.href)}>{item.cta}</Link>
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      {/* --- Scripture --------------------------------------------------- */}
      <Section band="top" tone="chalk" size="lg" ornament>
        <div className="mx-auto max-w-3xl">
          <ArabicQuote className="reveal" {...VERSES.baqarah261} />
        </div>
      </Section>

      {/* --- Testimonies -------------------------------------------------- */}
      <Section band="top" tone="white" size="lg">
        <SectionHeading
          kicker="From the archive"
          title="What people have written to us"
          standfirst="Messages the foundation has been sent over the years, published anonymously. Personal experiences rather than evidence — the full note sits with them."
        />
        <TestimonyWall className="mt-12" limit={3} />
        <div className="mt-4 text-center">
          <Link
            href={href("/prophetic-medicine")}
            className="inline-flex min-h-11 items-center font-medium text-oxblood underline decoration-apricot decoration-2 underline-offset-4"
          >
            Read more, and the note that goes with them
          </Link>
        </div>
      </Section>

      {/* --- Our family -------------------------------------------------- */}
      <Section band="top" tone="white" size="lg">
        <SectionHeading
          kicker="Our family"
          title="One foundation, two arms"
          standfirst="The charity is the parent. The Dawah Institute teaches; the Honey Enterprise trades. Their books are kept apart, and the foundation answers for both."
        />
        <div className="reveal mt-12">
          <StructureDiagram />
        </div>
      </Section>

    </>
  );
}
