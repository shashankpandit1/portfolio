import React from "react";
import Link from "next/link";
import { ContactForm } from "@/components/contact";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Contact & Consultations | Shashank Pandit",
  description: "Get in touch with Shashank Pandit for staff software engineering roles, system design audits, or technical consulting.",
};

export default function ContactPage() {
  return (
    <div className="py-12 max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <ContactForm />
    </div>
  );
}
