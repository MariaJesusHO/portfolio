import { redirect } from "next/navigation";

// ReFood has moved to /projects/refood (academic project, not professional work).
// The next.config.ts redirect handles the runtime case; this handles static generation.
export default function ReFoodRedirect() {
  redirect("/projects/refood");
}
