import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { business } from "@/data/site";
import { CTAButtons, CTABand, FAQList, SectionHeading } from "@/components/ui-kit";
import { CallbackForm } from "@/components/CallbackForm";
import { abs, breadcrumbSchema, faqSchema, meta, serviceSchema, webPageSchema } from "@/lib/seo";

const path = "/commercial-plumbing-mesa-az";
const title = `Commercial Plumber & Contractor Mesa AZ | Prestige`;
const description = `Commercial & industrial plumbing in Mesa, AZ. 24/7 emergency repairs, hydro jetting, restaurants, water heaters & maintenance. Call ${business.phoneDisplay}.`;
const keywords = [
  "commercial plumber Mesa AZ",
  "commercial plumbing contractor Mesa",
  "commercial plumbing services Mesa AZ",
  "industrial plumbing services Mesa",
  "emergency commercial plumber Mesa",
  business.name,
];

const faqs = [
  {
    q: "What commercial plumbing services do you provide in Mesa?",
    a: "We help Mesa businesses with emergency plumbing repairs, commercial drain cleaning, sewer line issues, water heaters, gas lines, fixture repairs, repiping, preventative maintenance and plumbing installations.",
  },
  {
    q: "Do you provide emergency commercial plumbing in Mesa?",
    a: "Yes. Call our direct line at (480) 885-4724 for current commercial emergency availability, including burst pipes, sewer backups, gas-line concerns and loss of water service.",
  },
  {
    q: "Can you work with property managers and restaurants?",
    a: "Yes. We support property managers, offices, retail spaces, restaurants, salons and other local businesses with clear scopes of work, photo documentation and upfront pricing before approved repairs begin.",
  },
  {
    q: "Where is Prestige Plumbing Company located?",
    a: "Our Mesa headquarters and dispatch location is 1120 E Jarvis Ave, Mesa, AZ 85204. From there we serve Mesa and nearby East Valley communities.",
  },
];

export const Route = createFileRoute("/commercial-plumbing-mesa-az")({
  head: () => ({
    meta: meta(title, description, path, "website", keywords),
    links: [{ rel: "canonical", href: abs(path) }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema("Commercial Plumbing", description, path)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(webPageSchema(title, description, path)),
      },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Commercial Plumbing", path },
          ]),
        ),
      },
    ],
  }),
  component: CommercialPlumbingPage,
});

function CommercialPlumbingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,209,197,0.25),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold text-secondary-foreground/70"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <Link to="/services" className="hover:text-white">
              Services
            </Link>{" "}
            <span aria-hidden="true">/</span> Commercial Plumbing
          </nav>
          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wide">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                Mesa-based dispatch
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                Upfront written pricing
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                Licensed & insured
              </span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Commercial Plumbing Contractor in Mesa, AZ
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary-foreground/80">
              Keep your business open with a licensed commercial plumber in Mesa, AZ. As a local
              Mesa commercial plumbing contractor, we handle commercial repairs, drain cleaning,
              water heaters, gas lines, and preventative maintenance.
            </p>
            <div className="mt-8">
              <CTAButtons dark label="Call Commercial Plumbing" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Commercial Plumbing Services"
            title="Practical Plumbing Support for Mesa Businesses"
            text="We work around your hours, protect your property and explain the recommended repair before work begins. Call for current availability and a clear service plan."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Emergency commercial plumbing",
                "Rapid guidance and repair planning for burst pipes, sewer backups, loss of water and urgent fixture failures.",
              ],
              [
                "Commercial drain cleaning",
                "Clear recurring blockages, slow drains and main-line issues with the right inspection and cleaning approach.",
              ],
              [
                "Water heaters and hot water",
                "Repair or replace commercial and high-demand water-heating equipment for offices, rentals, salons and restaurants.",
              ],
              [
                "Gas lines and plumbing installation",
                "Plan and repair gas and water piping for approved appliances, tenant improvements and business upgrades.",
              ],
              [
                "Preventative maintenance",
                "Reduce downtime with scheduled inspections, pressure checks, drain maintenance and fixture reviews.",
              ],
              [
                "Property manager support",
                "Documented scopes, photo updates and responsive communication for multi-unit and commercial properties.",
              ],
            ].map(([heading, text]) => (
              <article
                key={heading}
                className="rounded-2xl border border-border bg-card p-6 shadow-card hover-lift"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl gradient-brand text-primary-foreground">
                  <Wrench className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold">{heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-panel py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_320px] lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Why Mesa Businesses Call Prestige Plumbing Company
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              Plumbing downtime costs more than a repair. Our team helps local businesses understand
              the cause, compare repair options and plan work that respects operating schedules. We
              serve Mesa from 1120 E Jarvis Ave and also support businesses across the East Valley.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Direct phone access at (480) 885-4724",
                "Clear scope and pricing before approved work",
                "Service for offices, retail, restaurants and rentals",
                "Drain, sewer, gas, water and fixture expertise",
                "Clean, respectful worksites and communication",
                "Mesa headquarters at 1120 E Jarvis Ave",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm shadow-card"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-12 font-display text-2xl font-bold">
              Commercial &amp; Industrial Facilities We Serve
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <h4 className="font-display text-lg font-bold">Restaurants &amp; Food Service</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  High-pressure 4,000 PSI hydro jetting for kitchen grease lines, floor drains,
                  commercial disposals, and high-recovery hot water systems that keep health
                  inspections and service uninterrupted.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <h4 className="font-display text-lg font-bold">Industrial &amp; Warehouse</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Heavy-duty main sewer clearing, pressure vacuum breaker (PVB) and shutoff valve
                  replacements, compressed-air/water piping repairs, and rapid leak isolation for
                  Mesa industrial corridors.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <h4 className="font-display text-lg font-bold">Property Management &amp; HOAs</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Preventative maintenance contracts, multi-unit drain camera inspections, slab leak
                  pinpointing, and photo-documented flat-rate estimates for East Valley property
                  managers.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <h4 className="font-display text-lg font-bold">Offices, Retail &amp; Medical</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Discreet after-hours or same-day repairs for commercial restrooms, flushometers,
                  breakroom sinks, pressure regulators, and tenant improvement plumbing upgrades.
                </p>
              </div>
            </div>

            <h3 className="mt-12 font-display text-2xl font-bold">
              Related Commercial &amp; East Valley Plumbing Resources
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "Commercial Drain & Hydro Jetting", to: "/drain-and-sewer-mesa-az" },
                { label: "Commercial Water Heaters", to: "/water-heaters-mesa-az" },
                { label: "Commercial Gas Line Service", to: "/gas-line-mesa-az" },
                { label: "Acoustic Leak Detection", to: "/leak-detection-mesa-az" },
                { label: "Ahwatukee Commercial Plumbing", to: "/plumber-ahwatukee-az" },
                { label: "Chandler Plumbing", to: "/plumber-chandler-az" },
                { label: "Gilbert Plumbing", to: "/plumber-gilbert-az" },
                { label: "Tempe Plumbing", to: "/plumber-tempe-az" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <aside className="rounded-2xl border border-border bg-card p-6 shadow-float">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
              <ShieldCheck className="h-4 w-4" /> Local commercial support
            </div>
            <Building2 className="mt-6 h-9 w-9 text-primary" />
            <h2 className="mt-4 font-display text-2xl font-bold">
              Request a commercial plumbing estimate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Tell us about the property, the issue and your preferred schedule. We’ll help identify
              the next step.
            </p>
            <div className="mt-6">
              <CTAButtons label="Call Now" />
            </div>
            <Link
              to="/contact"
              className="mt-4 block rounded-full border border-border py-3 text-center text-sm font-bold hover:bg-muted"
            >
              Contact the team
            </Link>
          </aside>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <CallbackForm
            source="commercial_page"
            defaultService="Commercial / Industrial Plumbing"
            heading="Request a Commercial Plumbing Estimate or Walkthrough"
            subheading="Tell us about your Mesa or East Valley commercial property, facility issue, or maintenance schedule. For urgent commercial shutoffs or backups, call (480) 885-4724."
          />
        </div>
      </section>

      <section className="surface-panel py-16">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Commercial Plumbing FAQ"
            title="Questions From Mesa Business Owners"
          />
          <div className="mt-10">
            <FAQList faqs={faqs} />
          </div>
        </div>
      </section>

      <CTABand
        title="Need a Commercial Plumber in Mesa?"
        text="Call Prestige Plumbing Company to discuss emergency service, drain cleaning, repairs, installation or a maintenance plan."
        buttonLabel="Talk to a Commercial Plumber"
      />
    </>
  );
}
