import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cassie's Customs in New Baltimore, MI about orders, custom cakes, or meetup delivery in St. Clair County and Northern Macomb.",
};

export default function ContactPage() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <h1 className="font-serif text-4xl md:text-5xl">Contact</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
          Questions about an order, flavors, or meetup logistics? Send a note and
          Cassie will get back to you. Reminder: this is a home bakery based in
          New Baltimore, MI with meetup delivery across St. Clair County and
          Northern Macomb — no walk-in location.
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
