import type { Metadata } from "next";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { MailIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Academic CV",
  robots: { index: false },
};

/* Fallback only. When public/cv.pdf exists, next.config.ts redirects /cv to
   the PDF and this page is never shown. */
export default function CVPage() {
  return (
    <div className="container-page section">
      <div className="reading">
        <p className="eyebrow">Academic CV</p>
        <h1 className="t-page mt-3">CV available on request</h1>
        <p className="t-lead mt-4">
          The PDF is being updated. Please get in touch by email and I&apos;ll
          send you a copy.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ButtonLink href="mailto:redacted@example.invalid" variant="primary" icon={<MailIcon />}>
            Request by email
          </ButtonLink>
          <ArrowLink href="/about">About me</ArrowLink>
        </div>
      </div>
    </div>
  );
}
