import { useState, type FormEvent } from "react";
import { CheckCircle2, Phone, Send } from "lucide-react";
import { business } from "@/data/site";
import { trackLeadSubmit, trackPhoneClick } from "@/lib/analytics";

export function CallbackForm({
  source = "contact_page",
  heading = "Request a Callback or Written Estimate",
  subheading = "Share your issue and preferred city. For active leaks or urgent emergencies, please call us directly for 24/7 dispatch.",
  defaultService = "Drain Cleaning / Sewer",
}: {
  source?: string;
  heading?: string;
  subheading?: string;
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mesa, AZ");
  const [service, setService] = useState(defaultService);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    trackLeadSubmit(source, service);
    const subject = encodeURIComponent(`Plumbing Request (${service}) - ${city} - ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nCity: ${city}\nService: ${service}\nDetails: ${notes || "N/A"}`,
    );
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      <h2 className="font-display text-2xl font-bold">{heading}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subheading}</p>

      {submitted ? (
        <div className="mt-6 rounded-xl border border-primary/25 bg-primary/5 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="font-display text-base font-bold text-foreground">
                Request Prepared for {business.name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Your email draft has been opened to {business.email}. Need immediate dispatch or
                prefer to speak with a plumber right now?
              </p>
              <a
                href={business.phoneHref}
                onClick={() => trackPhoneClick(`${source}_form_confirmation`)}
                className="mt-4 inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-card"
              >
                <Phone className="h-4 w-4" /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${source}-name`} className="block text-xs font-bold uppercase">
                Full Name *
              </label>
              <input
                id={`${source}-name`}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor={`${source}-phone`} className="block text-xs font-bold uppercase">
                Phone Number *
              </label>
              <input
                id={`${source}-phone`}
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(480) 555-0199"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${source}-city`} className="block text-xs font-bold uppercase">
                City / Service Area
              </label>
              <select
                id={`${source}-city`}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              >
                {[
                  "Mesa, AZ",
                  "Chandler, AZ",
                  "Gilbert, AZ",
                  "Tempe, AZ",
                  "Scottsdale, AZ",
                  "Phoenix, AZ",
                  "Glendale, AZ",
                  "Queen Creek, AZ",
                  "San Tan Valley, AZ",
                  "Ahwatukee, AZ",
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${source}-service`} className="block text-xs font-bold uppercase">
                Service Needed
              </label>
              <select
                id={`${source}-service`}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              >
                {[
                  "Emergency Plumbing (24/7)",
                  "Drain Cleaning / Sewer",
                  "Commercial / Industrial Plumbing",
                  "Water Heater Repair / Tankless",
                  "Slab Leak / Leak Detection",
                  "Whole-Home Repiping",
                  "Gas Line Repair / Install",
                  "Bathroom / Kitchen Plumbing",
                  "Other Plumbing Request",
                ].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`${source}-notes`} className="block text-xs font-bold uppercase">
              Brief Description
            </label>
            <textarea
              id={`${source}-notes`}
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the plumbing issue, property type, or preferred callback window..."
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-card transition-transform hover:scale-105"
            >
              <Send className="h-4 w-4" /> Send Estimate Request
            </button>
            <a
              href={business.phoneHref}
              onClick={() => trackPhoneClick(`${source}_form_alt`)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold hover:border-primary hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" /> Or Call {business.phoneDisplay}
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
