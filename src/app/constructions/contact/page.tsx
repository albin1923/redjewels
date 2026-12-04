"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { Reveal } from "@/components/Motion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { COMPANY_INFO } from "@/lib/data";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export default function ConstructionsContactPage() {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="constructions" />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="PROJECT CONSULTATION"
              lightText="CONTACT"
              boldText="BUILDERS"
              subtitle="REQUEST A SITE VISIT OR BUDGET-ALIGNED BOQ ESTIMATE IN KERALA"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10">
              <EnquiryForm
                source="constructions"
                defaultDivision="Red Jewels Constructions"
                submitLabel="Request Site Consultation"
                successTitle="Project Enquiry Logged"
                successMessage="Our engineering team in Manganam, Kottayam has received your scope and will reach out to schedule a site inspection and budget plan."
                messagePlaceholder="Plot area, estimated sq.ft, target budget range, or project timeline..."
                messageRequired={false}
                fields={[
                  {
                    name: "clientName",
                    label: "Client Name",
                    placeholder: "Your full name",
                    required: true,
                  },
                  {
                    name: "phone",
                    label: "Phone / WhatsApp",
                    type: "tel",
                    placeholder: "+91 ...",
                    required: true,
                  },
                  {
                    name: "projectType",
                    label: "Project Type",
                    type: "select",
                    options: [
                      "Residential Dream Home",
                      "Commercial Building",
                      "Artificial Football Turf",
                      "Structural Civil Work",
                    ],
                  },
                  {
                    name: "siteLocation",
                    label: "Site Location",
                    placeholder: "e.g. Manganam, Kottayam",
                  },
                ]}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-zinc-800 bg-[#101014] p-7 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Office
                    </p>
                    <p className="mt-1 text-zinc-200">{COMPANY_INFO.hqAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Direct Line
                    </p>
                    <p className="mt-1 font-mono-tech text-xs text-zinc-200">
                      {COMPANY_INFO.phoneVentures}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Constructions
                </a>
              </div>

              <div className="border-l-2 border-red-600 bg-[#101014] p-6">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-red-400">
                  Affordable Quality Promise
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {COMPANY_INFO.buildersVision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
