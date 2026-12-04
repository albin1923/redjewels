"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { Reveal } from "@/components/Motion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { COMPANY_INFO } from "@/lib/data";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="GET IN TOUCH"
              lightText="CONTACT"
              boldText="RED JEWELS"
              italicAccent="kottayam"
              subtitle="DIRECT ENQUIRIES FOR FOOTBALL TRIALS, CONSTRUCTIONS &amp; CORPORATE VENTURES"
              size="xl"
            />
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10">
              <EnquiryForm
                source="ventures"
                defaultDivision="Ventures General"
                submitLabel="Send Enquiry"
                successTitle="Enquiry Logged"
                successMessage="Thank you for reaching out. Our Manganam, Kottayam desk has recorded your enquiry and will respond shortly."
                messagePlaceholder="Tell us about your trial enquiry, scholarship question, dream home construction scope, or partnership..."
                fields={[
                  {
                    name: "name",
                    label: "Full Name",
                    placeholder: "Your full name",
                    required: true,
                  },
                  {
                    name: "email",
                    label: "Email Address",
                    type: "email",
                    placeholder: "you@example.com",
                    required: true,
                  },
                  {
                    name: "phone",
                    label: "Phone / WhatsApp",
                    type: "tel",
                    placeholder: "+91 ...",
                  },
                  {
                    name: "division",
                    label: "Subdivision",
                    type: "select",
                    options: [
                      "Ventures General",
                      "Men's Football Academy",
                      "Women's Football Academy (RFA)",
                      "Red Jewels Constructions",
                    ],
                  },
                ]}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-zinc-800 bg-[#101014] p-7 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 text-red-500 shrink-0" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Headquarters
                    </p>
                    <p className="mt-1 text-zinc-200">{COMPANY_INFO.hqAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 text-red-500 shrink-0" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Phone Lines
                    </p>
                    <p className="mt-1 font-mono-tech text-xs text-zinc-200">
                      Ventures &amp; Builders: {COMPANY_INFO.phoneVentures}
                    </p>
                    <p className="mt-0.5 font-mono-tech text-xs text-zinc-200">
                      Football Academy: {COMPANY_INFO.phoneAcademy}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 text-red-500 shrink-0" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Email
                    </p>
                    <p className="mt-1 text-zinc-200">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="clip-bevel h-64 overflow-hidden border border-zinc-800 bg-[#101014]">
                <iframe
                  title="Red Jewels Ventures Map"
                  src={COMPANY_INFO.mapEmbedUrl}
                  className="h-full w-full border-0 grayscale invert contrast-125 opacity-80"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
