import type { Metadata } from "next";
import { getCaseStudy } from "@/lib/case-studies";
import { CaseHero, CaseBody, Section, Lead, P, Insight, StatCards } from "@/components/case-study";
import { KeyList, Callout } from "@/components/article";
import { OptionalFigure, OptionalFigureRow } from "@/components/OptionalFigure";
import { FacilitaEcosystemDiagram } from "@/components/FacilitaEcosystemDiagram";

export const metadata: Metadata = {
  title: "Facilita Perú",
  description:
    "Case study: interface design of Facilita Perú, a shared platform that lets Peruvian public entities digitise their services and citizens complete them online (2021–2023).",
};

const nav = [
  { id: "overview", label: "Overview" },
  { id: "context", label: "Context and challenge" },
  { id: "ecosystem", label: "Platform ecosystem" },
  { id: "forms", label: "Form creation" },
  { id: "requests", label: "Requests and documents" },
  { id: "procedures", label: "Multi-step procedures" },
  { id: "citizens", label: "Citizen experience" },
  { id: "capabilities", label: "Additional capabilities" },
  { id: "contribution", label: "My contribution" },
  { id: "outcome", label: "Outcome" },
];

const SOURCES = {
  about: "https://www.gob.pe/55008-que-es-facilita-peru",
  history: "https://guias.servicios.gob.pe/facilita/acerca/index",
  roles: "https://guias.servicios.gob.pe/facilita/gestionar-usuarios/tipos-usuarios",
  statistics: "https://guias.servicios.gob.pe/facilita/estadisticas/index",
  report:
    "https://cdn.www.gob.pe/uploads/document/file/4926629/SGTD_InformeSituacional_020823.pdf#page=103",
  dashboard: "https://indicadores.digital.gob.pe/",
};

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="prose-link" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function FacilitaPeruPage() {
  const cs = getCaseStudy("facilita-peru")!;
  const fig = cs.figures!;

  const meta: [string, string][] = [
    ["Timeline", cs.period],
    ["Role", "Senior UI Designer (Freelance)"],
    ["Collaboration", "With Sergio Mitsunaga (UX research lead), product and engineering"],
    ["Domain", "Civic tech · GovTech"],
  ];

  return (
    <>
      <CaseHero cs={cs} meta={meta} />

      <CaseBody nav={nav}>
        <Section id="overview" tag="Case study" title="Overview">
          <Lead>
            Facilita Perú is the Peruvian State&apos;s shared platform for
            digital requests. Launched in July 2020, during the pandemic, it
            lets public entities digitise their procedures and services without
            building, installing or maintaining their own systems.
          </Lead>
          <P>
            Public servants use it to build forms, manage requests and internal
            documents, configure procedures that pass through several people,
            administer users and permissions, and follow statistics. Citizens
            use it to complete a published service online. The platform is
            managed by the Secretariat of Government and Digital Transformation
            (SGTD) of the Presidency of the Council of Ministers and is part of
            Gob.pe (<Ext href={SOURCES.about}>official description</Ext>,{" "}
            <Ext href={SOURCES.history}>history</Ext>). I joined in 2021 and
            worked on it until 2023 as a Senior UI Designer (freelance),
            responsible for the interface design of several of its modules.
            <strong>Sergio Mitsunaga</strong> led the UX research; we worked
            together on interpreting its findings, alongside the wider product
            and engineering team.
          </P>
        </Section>

        <Section id="context" tag="Context" title="Context and challenge">
          <P>
            The pandemic closed the counters where most procedures were done in
            person. Public entities at every level of government, national,
            regional and local, had to move their services online quickly, but
            their starting points were very different: large national
            institutions with their own technology teams, and small
            municipalities with no IT staff and many procedures still on paper.
          </P>
          <P>
            The design challenge was to serve both with one product. It had to
            be flexible enough for very different procedures, simple enough for
            a public servant with no technical background, and consistent enough
            that a citizen would recognise the same patterns in every
            entity&apos;s services.
          </P>
        </Section>

        <Section id="ecosystem" tag="How it fits together" title="Platform ecosystem">
          <P>
            Facilita sits between two groups. Inside each entity, public servants
            with different roles configure and run services. Outside, citizens
            use what those entities publish. The modules below are the ones
            covered in the rest of this case study.
          </P>
          <FacilitaEcosystemDiagram />
          <Callout label="Designs and the deployed platform">
            The screens on this page are from the original designs made
            between 2021 and 2023, not from the live platform. Where the
            official guide documents a feature as deployed, such as{" "}
            <Ext href={SOURCES.roles}>user types and permissions</Ext> or{" "}
            <Ext href={SOURCES.statistics}>statistics</Ext>, the text says so,
            and notes where the deployed version differs from the design.
          </Callout>
        </Section>

        <Section id="forms" tag="For public servants" title="Form creation and configuration">
          <P>
            Forms are the core of most services. An entity creates one in four
            steps: type and base, configuration, questions, and preview and
            publication. Each question has a type, labels, an optional
            description and a required setting, and can be moved up or down.
            Some types carry their own validation: a contact question can send
            the citizen a verification code, and an ID number is checked
            against the document type selected.
          </P>
          <OptionalFigure figure={fig["form-builder"]} />

          <Insight title="Templates instead of copies" findings={["research"]}>
            <P>
              Research showed entities building different forms for the same
              procedure, often missing requirements set by regulation. The answer
              was a library of templates for the most common procedures, built
              from those requirements, so a small municipality could start from
              a compliant form rather than a blank page.
            </P>
            <P>
              An early idea was to let entities reuse each other&apos;s forms.
              We set it aside: it would have spread non-compliant forms across
              the State. Deciding what not to build was part of the design.
            </P>
          </Insight>
        </Section>

        <Section id="requests" tag="For public servants" title="Request and document management">
          <P>
            Each public servant has an inbox of the services assigned to them,
            showing at a glance what is new, open or urgent. Internal documents,
            such as memos between areas, have their own module: each is marked
            urgent, to act on or for information, and can be filtered by status,
            type, number and date.
          </P>
          <P>
            What each person can see and do depends on their user type. The{" "}
            <Ext href={SOURCES.roles}>official guide</Ext>{" "}describes three:
            entity coordinators, who manage all of an entity&apos;s forms,
            users, procedures and payment methods; site coordinators, who do
            the same for one office; and collaborators, who manage the forms
            assigned to them. The same platform therefore works for a
            two-person office and a large institution.
          </P>

          <Insight title="Reusing a validated inbox" findings={["decision"]}>
            <P>
              Request inboxes and detail pages already existed in other Gob.pe
              services, tested with users and running in production. With the
              Product Owner, we chose to reuse that format and focus on targeted
              improvements: flagging requests close to their deadline, and
              recording in the history which person carried out each task.
            </P>
          </Insight>
          <OptionalFigureRow
            figures={[fig["request-inbox"], fig["request-inbox-mobile"]]}
          />
          <OptionalFigure figure={fig["document-management"]} />
        </Section>

        <Section id="procedures" tag="For public servants" title="Multi-step procedures">
          <P>
            Some procedures pass through several people before a citizen gets an
            answer. A request for access to public information, for example,
            moves between the citizen, the officer responsible for it and the
            area that holds the information. The procedure builder describes
            this: the user types involved, the tasks each one can perform, and
            how tasks connect, with the status each step produces, the tasks it
            enables next, a time limit and any additional rules.
          </P>
          <Insight title="From flowchart to columns" findings={["testing"]}>
            <P>
              The first version drew each procedure as a flowchart. In usability
              testing, real procedures had so many back-and-forth steps that the
              charts became unreadable. The final design shows one column per
              user type, and the connections for each task are defined
              separately.
            </P>
          </Insight>
          <OptionalFigure figure={fig["procedure-builder"]} />
          <OptionalFigure figure={fig["procedure-rules"]} />
        </Section>

        <Section id="citizens" tag="For citizens" title="Citizen experience">
          <P>
            Citizens complete a published service as a short sequence of steps,
            online and at any time, with the fee, when there is one, visible
            throughout. In the designs, a paid procedure ends with a payment
            step that offers bank transfer, PagoEfectivo or Págalo.pe, each
            explained in terms of the channels it covers, from digital wallets
            and online banking to cards and in-person agents. The{" "}
            <Ext href={SOURCES.about}>official description</Ext> confirms a
            payments feature; the providers available may differ from those in
            the designs. Because many people complete procedures on a phone,
            every citizen-facing screen was designed to be responsive.
          </P>
          <OptionalFigure figure={fig["citizen-form"]} />
          <OptionalFigureRow
            figures={[fig["citizen-payment"], fig["citizen-payment-mobile"]]}
          />
        </Section>

        <Section id="capabilities" tag="Beyond forms" title="Additional capabilities">
          <KeyList
            items={[
              {
                term: "Quick queries",
                detail:
                  "Pages where a citizen enters their ID number to check a result, such as eligibility for a subsidy. The entity uploads a spreadsheet of IDs and results and writes the message for each outcome. Research showed that entities wanted their own logo on the page and citizens wanted to keep their result, so entities can add their logo and citizens can email the result to themselves.",
              },
              {
                term: "Payment configuration",
                detail:
                  "Linking an entity's payment account asks for as little data as possible without weakening security.",
              },
              {
                term: "Statistics and reports",
                detail: (
                  <>
                    The design below shows totals across entities, users,
                    forms, quick queries, templates and procedures, filtered by
                    entity type and location, with a monthly chart. In the
                    deployed version, documented in the{" "}
                    <Ext href={SOURCES.statistics}>official guide</Ext>, each
                    entity sees a summary of users, forms, responses and
                    requests handled, detailed indicators filtered by
                    publication status and date, and Excel downloads.
                  </>
                ),
              },
              {
                term: "Help centre and tutorials",
                detail:
                  "In the designs, tutorial articles for the public servants who configure services, organised by topic (forms, templates, quick queries, procedures, documents, payment methods, configuration) and written in sections with text, images and video. The SGTD also runs training sessions for entities.",
              },
            ]}
          />
          <OptionalFigure figure={fig["statistics-dashboard"]} />
          <OptionalFigure figure={fig["help-centre"]} />
        </Section>

        <Section id="contribution" tag="Role" title="My contribution and collaboration">
          <P>
            The platform was the work of a multidisciplinary team. Its
            implementation was done by the engineering team; my part was
            design.
          </P>
          <KeyList
            items={[
              {
                term: "Interface design",
                detail:
                  "My main responsibility: the interfaces and administrative flows of several modules for public servants, and the citizen-facing screens that go with them, from first proposal to handoff.",
              },
              {
                term: "Design system",
                detail:
                  "Contributed to the government's design system, working on its shared components and visual language: Peruvian red and institutional blue, Roboto for legibility across devices, and illustrated icons as communication aids for people with varied digital experience.",
              },
              {
                term: "From research to design",
                detail:
                  "Sergio Mitsunaga led the UX research. I took notes in user interviews, and together we interpreted the findings and usability tests and translated them into design decisions such as those described above.",
              },
              {
                term: "Collaboration",
                detail:
                  "Worked with Sergio Mitsunaga on research-informed design decisions, with the Product Owner on scope and with engineering on handoff.",
              },
            ]}
          />
        </Section>

        <Section id="outcome" tag="Result" title="Outcome">
          <P>
            By the end of my time on the project, an entity could use one shared
            platform to publish forms from templates or from scratch, receive
            and manage requests and internal documents, run procedures that
            involve several people, offer quick queries and payments, and follow
            its activity in statistics, all without building its own systems.
            Citizens could find, complete and pay for those services online, on
            desktop or mobile.
          </P>

          <h3 className="t-h3 pt-2">Platform-wide impact</h3>
          <P>
            These figures describe the platform as a whole. They reflect the
            work of many teams and of the entities that adopted it, not my
            individual contribution.
          </P>
          <StatCards
            items={[
              { value: "1,041", label: "public entities" },
              { value: "4,197", label: "digital forms" },
              { value: "1,127,649", label: "citizen requests" },
            ]}
          />
          <p className="t-meta">
            Source: Secretariat of Government and Digital Transformation,{" "}
            <Ext href={SOURCES.report}>management report published in August 2023, p. 103</Ext>.
          </p>
          <P>
            The platform has kept growing since. On 22 December 2026, the{" "}
            <Ext href={SOURCES.dashboard}>official digital government dashboard</Ext>{" "}
            reported 2,409 entities onboarded, 14,936 forms created, 7,444,146
            requests received and 11,704 users.
          </P>

          <h3 className="t-h3 pt-2">What I took from it</h3>
          <P>
            Testing matters most where things get complex: twice, the obvious
            first design failed in front of real users. And designing for the
            least-resourced user, a small municipality with no IT staff, made the
            platform clearer for everyone else as well.
          </P>
        </Section>
      </CaseBody>
    </>
  );
}
