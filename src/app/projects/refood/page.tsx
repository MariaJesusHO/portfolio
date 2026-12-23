import type { Metadata } from "next";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Callout } from "@/components/article";
import { OptionalFigure, OptionalFigureRow } from "@/components/OptionalFigure";
import type { CaseFigure } from "@/lib/case-studies";
import {
  Section,
  Lead,
  P,
  Insight,
  StatCards,
  PersonaCard,
  ImagePlaceholder,
} from "@/components/case-study";

const project = getProject("refood")!;

/**
 * Screenshots of the live demo (simulated data), captured at 2x from
 * re-food-brown.vercel.app: mobile at 390 px, the business portal at 1280 px.
 */
const dir = "/images/projects/refood";
const shot = (
  name: string,
  alt: string,
  caption: string,
  frame: CaseFigure["frame"] = "mobile",
): CaseFigure => ({ src: `${dir}/${name}.webp`, alt, caption, frame });

const fig = {
  cover: shot(
    "cover",
    "ReFood business portal dashboard beside the consumer app's explore feed on a phone",
    "The two surfaces of the prototype: the business portal and the consumer app.",
    "desktop",
  ),
  explore: shot(
    "explore",
    "Consumer explore feed: bag cards with photo, restaurant name, bag title, original and rescue price, distance, pickup window and rating",
    "Explore feed: the restaurant leads each card, with the price beside it.",
  ),
  restaurant: shot(
    "restaurant",
    "Restaurant page for KFC Plaza San Miguel with rating, verification badge and today's bags, including content and allergen tags",
    "Restaurant page: who is behind the bag, and what it may contain.",
  ),
  dashboard: shot(
    "business-dashboard",
    "Business portal corporate dashboard: bags sold, revenue recovered, food saved and CO2 avoided, a weekly bar chart and a per-branch table",
    "Business dashboard: results framed as food rescued and CO₂ avoided.",
    "desktop",
  ),
  booking: shot(
    "booking",
    "Booking screen: bag summary, quantity stepper and payment methods Yape, Plin, card, Apple Pay and pay at pickup",
    "Booking: one screen for quantity and payment.",
  ),
  newBag: shot(
    "business-new-bag",
    "Business portal form to publish a new surprise bag: branch, title, category, original and rescue price, pickup window, quantity, diet tags and allergens",
    "Publishing a bag from the business portal, with defaults pre-filled.",
    "desktop",
  ),
  confirmed: shot(
    "booking-confirmed",
    "Booking confirmed screen with pickup QR code, pickup window, payment method and a line on food and CO2 saved by this booking",
    "Confirmation: the impact of the booking appears without an extra step.",
  ),
  paymentFailed: shot(
    "payment-failed",
    "Payment failed screen explaining the bank declined the transaction, with Retry payment and Change payment method buttons",
    "After the audit: a failed payment explains itself and offers two ways out.",
  ),
  orderDetail: shot(
    "order-detail",
    "Order detail with three tabs, Pickup, Detail and Review; the Pickup tab shows the QR code, a simulate-scan button and cancel",
    "After the audit: order detail split into Pickup, Detail and Review tabs.",
  ),
  map: shot(
    "map",
    "Map of Lima with numbered pins coloured by bag availability: available, few left, sold out",
    "Map view, with pins coloured by availability.",
  ),
  assistant: shot(
    "assistant",
    "Refi assistant chat screen with a greeting and suggested questions",
    "Refi, the rule-based assistant (simulated, not a trained model).",
  ),
  forecast: shot(
    "business-forecast",
    "Business portal surplus forecast: seven-day bar chart with confidence bands and a recommendation of publish time and discount",
    "Surplus forecast and publishing recommendation (simulated data).",
    "desktop",
  ),
  pickups: shot(
    "business-pickups",
    "Business portal pending pickups list with order codes, bag, branch, payment method and buttons to scan the QR or enter the code",
    "Pickup validation: scan the QR code or type the order code.",
    "desktop",
  ),
} satisfies Record<string, CaseFigure>;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const nav = [
  { id: "problem", label: "The problem" },
  { id: "personas", label: "The two-user tension" },
  { id: "research", label: "Research & process" },
  { id: "decisions", label: "Key design decisions" },
  { id: "prototype", label: "The prototype" },
  { id: "evaluation", label: "Evaluation" },
  { id: "reflections", label: "What I learned" },
];

export default function ReFoodPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Academic"],
    ["Collaboration", "React prototype built individually, for a group course"],
    ["Role", "UX Engineer — research, design system, front-end prototype"],
    ["Course", "Diseño y Tecnologías UX"],
    ["Institution", "Universidad Peruana de Ciencias Aplicadas (UPC)"],
    ["Stack", "React · TypeScript · Vite · Tailwind CSS"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      {/* Cover */}
      <div className="container-page pt-8 empty:hidden">
        <OptionalFigure figure={fig.cover} />
      </div>

      <ProjectBody nav={nav}>
        <Section id="problem" tag="Context" title="The problem">
          <P>
            Peru faces a paradox at scale. Roughly 12 million tons of food are
            lost or wasted every year — nearly half the national food supply —
            while 51% of Peruvian families live with food insecurity. At the
            individual level, the average Peruvian discards around 67 kg of food
            per year.
          </P>
          <StatCards
            items={[
              {
                value: "12 M tons",
                label:
                  "food lost or wasted per year (47.6% of national supply) — PNUD",
              },
              { value: "67 kg", label: "waste per capita per year — MINAM" },
              {
                value: "51%",
                label: "of Peruvian families with food insecurity",
              },
            ]}
          />
          <P>
            The obstacle is not a shortage of surplus. Restaurants, bakeries and
            cafeterias in Lima know by mid-afternoon what will be left over at
            closing. That knowledge stays in a staff member&apos;s head or on a
            whiteboard — it never becomes a rescue decision. The missing piece
            was a fast, reliable digital channel between the business and the
            nearby consumer willing to buy that meal before it gets thrown out.
          </P>
        </Section>

        <Section id="personas" tag="Framing" title="The two-user tension">
          <Lead>
            ReFood is a two-sided platform, and its core design challenge is not
            a usability problem — it is a perception problem on both sides
            simultaneously.
          </Lead>
          <div className="grid gap-6 sm:grid-cols-2">
            <PersonaCard
              name="Ana -- the consumer"
              quote="I want to eat well and spend less, but I also want to feel like I'm doing something good for the planet."
            >
              Ana is motivated by both price and environmental impact. But she
              has tried a &quot;discount meal&quot; before and was disappointed
              — she now needs social proof and brand recognition before she will
              trust reduced-price food again. Her barrier is not awareness; it
              is trust.
            </PersonaCard>
            <PersonaCard
              name="Carlos -- the restaurant operator"
              quote="I already know what's going to be left over. I just don't have a fast way to move it."
            >
              Carlos knows the surplus exists and wants to recover raw material
              costs. His barrier is fear: he worries that publishing food at a
              discount will signal poor quality to regular customers and damage
              the branch&apos;s brand. Speed of publication and frame of the
              action both matter.
            </PersonaCard>
          </div>
          <P>
            These two tensions point in opposite directions. Ana needs the
            operator&apos;s brand prominently visible to trust the bag. Carlos
            needs the platform to frame the act as &ldquo;rescue&rdquo; — not
            &ldquo;leftovers&rdquo; — so it does not feel like a signal of
            failure. Designing for one without the other breaks the loop.
          </P>
          <ImagePlaceholder label="Journey maps for Ana and Carlos, or the two empathy maps side by side" />
        </Section>

        <Section id="research" tag="Discovery" title="Research & process">
          <P>
            The project started with a research phase before any wireframes were
            drawn. Methods used:
          </P>
          <ul className="space-y-3">
            {[
              [
                "Desk research",
                "Benchmarking the Too Good To Go model, Peruvian food-waste statistics from PNUD, MINAM and WFP, and competitive analysis of Rappi, PedidosYa and local apps.",
              ],
              [
                "Survey (n = 87)",
                "Online questionnaire to university students and young professionals in Lima Metropolitana, covering food habits, payment behaviour and attitudes towards surplus food.",
              ],
              [
                "In-depth interviews",
                "Semi-structured sessions with cafeteria and restaurant staff at urban formal businesses, probing end-of-day surplus workflows and barriers to adoption.",
              ],
              [
                "Affinity mapping & empathy maps",
                "Clustering interview insights across themes per persona; empathy maps constructed per user from the interview data.",
              ],
            ].map(([term, desc]) => (
              <li
                key={term}
                className="flex gap-3 leading-relaxed text-[var(--muted)]"
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>
                  <strong>{term}</strong> — {desc}
                </span>
              </li>
            ))}
          </ul>
          <P>
            The research produced the two personas and their journey maps, which
            fed directly into the design decisions below. Each key decision in
            the prototype traces back to a specific finding.
          </P>
          <ImagePlaceholder label="Affinity map / research synthesis board" />
        </Section>

        <Section id="decisions" tag="Design decisions" title="Key design decisions">
          <div className="space-y-10">
            <Insight
              title="Brand logo and name visible before price"
              findings={["interview"]}
            >
              <P>
                Interviews revealed that Ana&apos;s biggest hesitation was not
                the price point — it was whether the source was a business she
                recognised and trusted. The explore feed was designed to surface
                the restaurant name and logo as the primary visual anchor on
                every bag card, above the price. Bag content category (bakery,
                hot meals, etc.) is shown to reduce &ldquo;surprise
                anxiety&rdquo; without removing the surprise element that keeps
                margins viable for operators.
              </P>
              <OptionalFigureRow figures={[fig.explore, fig.restaurant]} />
            </Insight>

            <Insight
              title={`"Rescue" framing as a platform-wide copy principle`}
              findings={["interview"]}
            >
              <P>
                Carlos&apos;s core fear was that discounting food would read as
                a quality signal. Every touchpoint in the business portal — bag
                creation labels, dashboard metrics, validation confirmations —
                uses the word &ldquo;rescue&rdquo; (rescate) and never
                &ldquo;leftovers&rdquo; (sobras) or &ldquo;unsold stock.&rdquo;
                The dashboard shows &ldquo;bags rescued&rdquo; and &ldquo;CO₂
                avoided,&rdquo; framing the operator&apos;s action as an
                environmental contribution rather than a clearance sale. This
                was a copy decision enforced across the entire design system,
                not a one-off label choice.
              </P>
              <OptionalFigure figure={fig.dashboard} />
            </Insight>

            <Insight
              title="Sub-60s booking flow; bag creation under 2 minutes"
              findings={["desk", "interview"]}
            >
              <P>
                Survey data showed Ana&apos;s primary friction with food apps is
                time — she books between classes or shifts. Operator interviews
                showed Carlos publishes surplus from the counter during service,
                not in a quiet back office. Both constraints pointed to the same
                design requirement: the consumer booking flow must complete in
                under 60 seconds; bag creation for the operator must take under
                2 minutes with smart defaults from previous publications. The
                prototype enforces both through a minimal-step booking screen
                and a one-tap-repeat pattern for operators.
              </P>
              <OptionalFigureRow figures={[fig.newBag, fig.booking]} />
            </Insight>

            <Insight
              title="Passive impact metrics for the consumer"
              findings={["desk"]}
            >
              <P>
                The survey confirmed that environmental impact is a genuine
                motivator for Ana&apos;s segment — but only if it requires no
                extra effort. Metrics like CO₂ avoided and meals rescued appear
                automatically after each pickup on the order confirmation screen
                and in the profile, without requiring her to navigate to a
                separate &ldquo;impact&rdquo; section. Making the reward passive
                removes the effort cost that would otherwise filter it out of
                the core journey.
              </P>
              <OptionalFigure figure={fig.confirmed} />
            </Insight>
          </div>
        </Section>

        <Section id="prototype" tag="Software" title="The prototype">
          <P>
            Both surfaces live in one React and TypeScript codebase: a
            mobile-first consumer PWA to discover, reserve and pick up surprise
            bags with a QR code, and a desktop business portal to publish bags,
            validate pickups, handle complaints, log donations and see impact
            metrics.
          </P>
          <OptionalFigureRow figures={[fig.forecast, fig.map]} />
          <OptionalFigureRow figures={[fig.pickups, fig.assistant]} />
          <Callout label="Simulated features">
            <p>
              There is no backend: all data is simulated in the browser. The
              business portal&apos;s demand forecasts are generated
              deterministically from each branch&apos;s identifier, and Refi,
              the consumer assistant, answers with rules over the local
              catalogue and orders. Both illustrate the intended experience;
              neither is a trained AI model.
            </p>
          </Callout>
          <Callout label="Later: a full-stack implementation">
            <p>
              This page and its demo show the simulated React prototype. In a
              later course, Desarrollo para Entorno Web (UPC, 2026), a team
              rebuilt ReFood as a collaborative full-stack implementation: an
              Angular front end and a REST API on AWS (API Gateway and Lambda),
              with data in Microsoft SQL Server on Amazon RDS. I was Product
              Owner and a developer: I built consumer-facing features and
              configured the AWS backend services and their integrations,
              including rebuilding the environment when it was lost. That
              version lives in a private team repository and is not published
              here.
            </p>
          </Callout>
        </Section>

        <Section id="evaluation" tag="Validation" title="Evaluation">
          <P>
            After the prototype was built, I ran a structured evaluation using
            Nielsen&apos;s 10 usability heuristics across both surfaces — the
            consumer PWA and the business portal. Of the 10 heuristics, 3 were
            fully passing before the audit cycle. All 10 were addressed by the
            end of it.
          </P>
          <StatCards
            items={[
              { value: "3 / 10", label: "heuristics fully passing before audit" },
              { value: "10 / 10", label: "fully addressed after audit cycle" },
              {
                value: "2 surfaces",
                label: "consumer PWA + business portal evaluated",
              },
            ]}
          />
          <P>Three findings from the audit were particularly instructive:</P>
          <div className="space-y-10">
            <Insight
              title="Payment failure had no UI (H9 — Error recovery)"
              findings={["audit"]}
            >
              <P>
                The booking flow only modelled the success path. If payment
                failed, the user saw nothing and had no recovery route — a
                silent dead end. The fix added a distinct failed state showing a
                plain-language explanation with two clear exits: retry with the
                same payment method, or go back and change it. It is easy to
                design for the happy path; the audit forced me to account for
                what happens when the system fails the user.
              </P>
              <OptionalFigure figure={fig.paymentFailed} />
            </Insight>

            <Insight
              title="Order detail was a single scroll of unrelated content (H8 — Minimalist design)"
              findings={["audit"]}
            >
              <P>
                The order detail screen stacked the QR code, order summary,
                review form and complaint form in a single long scroll — four
                contexts competing for the same space. The fix restructured it
                into three tabs: Pickup (QR + cancel), Detail (restaurant, bag,
                total) and Review (rating + complaint). A dot badge on the
                Review tab when a rating is pending removes the need to discover
                it independently. Reducing what is visible at once is not
                simplification for its own sake — it is removing the cognitive
                cost of deciding what to look at.
              </P>
              <OptionalFigure figure={fig.orderDetail} />
            </Insight>

            <Insight
              title="Complaint submission was irreversible (H3 — User control)"
              findings={["audit"]}
            >
              <P>
                Tapping &ldquo;Send&rdquo; on a complaint immediately committed
                the action — no confirmation, no undo. The fix introduced an
                optimistic undo pattern: the complaint is held in local state
                for 5 seconds before reaching the store, and a snackbar with an
                &ldquo;Undo&rdquo; option appears during that window. This
                pattern reappeared in two places in the codebase, which made it
                worth extracting as a reusable approach rather than a one-off
                fix.
              </P>
              <ImagePlaceholder label="Snackbar with 5-second Undo on complaint submission" />
            </Insight>
          </div>
        </Section>

        <Section id="reflections" title="What I learned">
          <P>
            The most important shift this project produced was realising that
            behaviour-change design and task-completion design require different
            instincts. Most UX work optimises for efficiency — fewer taps,
            clearer labels, faster flows. ReFood needed that, but the deeper
            problem was not flow efficiency: it was that both users had an
            emotional barrier that no flow optimisation could fix. Ana&apos;s
            distrust of &ldquo;reduced price&rdquo; food and Carlos&apos;s fear
            of brand damage were perception problems. The design had to change
            what the action meant to each person, not just how easy it was to
            complete.
          </P>
          <P>
            The heuristics audit taught me something different: a product can
            pass functional review and still strand users in invisible dead ends.
            The payment failure case had no bug — the code worked correctly. The
            gap was a missing model of what happens when the system is right but
            the world does not cooperate. Structured evaluation methods find
            those gaps precisely because they impose a frame that intuition skips
            over.
          </P>
          <P>
            The two-sided nature of the platform also reinforced that the unit
            of design is rarely one person. Every decision about Ana&apos;s
            experience had consequences for Carlos&apos;s willingness to
            participate, and vice versa. That interdependence is what makes
            platform design genuinely harder than single-user product design —
            and more interesting.
          </P>
        </Section>
      </ProjectBody>
    </>
  );
}
