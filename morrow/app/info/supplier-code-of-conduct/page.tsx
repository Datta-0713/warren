import type { Metadata } from "next";
import { LegalDoc, type LegalSection } from "@/components/LegalDoc";
import { pageMetadata } from "@/lib/meta";
import { site } from "@/lib/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Supplier Code of Conduct",
  description:
    "What Morrow Architects expects of the contractors, makers, consultants and suppliers who work with us: fair treatment, safe sites, honest materials, environmental care and a clear way to raise concerns.",
  path: "/info/supplier-code-of-conduct",
});

const sections: LegalSection[] = [
  {
    heading: "Purpose",
    paragraphs: [
      `${site.name} builds with — and alongside — hundreds of people who are not on our payroll: masons, carpenters, stone carvers, fabricators, electricians, consultants, waste handlers and equipment providers. This Supplier Code of Conduct sets out what we expect of every organisation and individual who supplies goods or services to us, on any site or in any studio.`,
      "We apply the same standard to ourselves. Where our own conduct falls short, we want to hear about it through the same channels described below.",
    ],
  },
  {
    heading: "Fair and equal treatment",
    paragraphs: [
      "Everyone who works on a Morrow project is to be treated with dignity and respect. Suppliers must not discriminate on the basis of caste, religion, gender, gender identity, sexual orientation, disability, age, language, region or marital or parental status, in hiring, pay, promotion or conditions of work.",
    ],
  },
  {
    heading: "Wages and working hours",
    list: [
      "Workers must be paid at least the statutory minimum wage for the work they do, on time and fully, regardless of the payment schedule between the supplier and the main contractor.",
      "Overtime must be voluntary and paid at the statutory rate. Total working hours must comply with applicable Indian labour law.",
      "Deductions from wages may only be those permitted by law. Records of hours and wages must be kept and made available for inspection on request.",
      "For a supplier employing workers through a sub-contractor, the responsibilities in this Code pass down to that sub-contractor without exception.",
    ],
  },
  {
    heading: "No child or forced labour",
    paragraphs: [
      "Suppliers must not employ anyone below the age of fourteen, or below the age of eighteen for work that is hazardous, and must not use any form of forced, bonded, trafficked or prison labour. Identity and age records must be verified before employment begins.",
      "We recognise that many of the craft practices we love are family trades. Young people learning a trade alongside the family are welcome at the studio, but they must not be left in unsupervised or unsafe work.",
    ],
  },
  {
    heading: "Health and safety",
    paragraphs: [
      "Suppliers must provide a safe working environment: personal protective equipment appropriate to the task, safe scaffolding and ladders, guarded machinery, clean drinking water, adequate sanitation and a shaded place to rest. Occupational hazards — dust, silica, heat, noise and electrical work — must be assessed and controlled before work starts.",
      "Every worker has the right and the duty to stop work they believe is unsafe, and no one may be penalised for doing so. Incidents must be recorded and reported to our site architect within twenty-four hours.",
    ],
  },
  {
    heading: "Environmental care",
    list: [
      "Minimise waste on site; segregate recyclable and non-recyclable material, and never burn or bury construction waste.",
      "Protect water — no discharge of slurry, paint or cement wash into drains, nallahs or lakes. Store fuels and chemicals on bunded surfaces.",
      "Protect trees and wildlife on and around the site. Where a tree must be removed, follow the applicable municipal permission process and notify us first.",
      "Prefer local, low-carbon and responsibly sourced materials, and avoid timber or stone from protected or illegal sources. We will ask for proof of origin for such materials.",
      "Control dust and noise, especially near homes, schools and hospitals; work hours on noisy activities must follow local rules and our project brief.",
    ],
  },
  {
    heading: "Honesty and integrity",
    paragraphs: [
      "Suppliers must not offer or accept bribes, gifts that could influence a decision, or any other improper advantage. Confidential drawings, costs and client information must be kept confidential and used only for the project they were shared for.",
      "We ask for accurate quality records and honest reporting of progress. A problem reported early is a problem we can solve together; one discovered later costs everyone more.",
    ],
  },
  {
    heading: "Raising a concern",
    paragraphs: [
      `If you see something that conflicts with this Code — on our site, in our studio or at a supplier's premises — please tell us. Write to ${site.email} with the subject line "Supplier Code concern", or ask any project architect in person for the contact details of our ethics lead.`,
      "Concerns can be raised confidentially and, where the law allows, anonymously. We will investigate in good faith and will not retaliate against anyone who raises a concern honestly, even if they turn out to be mistaken. Workers who feel unable to raise a concern directly with a supplier may contact Morrow directly at any time.",
    ],
  },
  {
    heading: "Expectations of our suppliers",
    paragraphs: [
      "We expect suppliers to confirm in writing that they have read and will follow this Code when they are appointed. On larger contracts we may include it as a schedule. We will ask for evidence of compliance on request and may visit workplaces without notice where we have a reasonable concern.",
      "A serious or repeated breach may lead us to suspend work, withhold payment for unperformed work or end the appointment in line with the contract.",
    ],
  },
  {
    heading: "Review",
    paragraphs: [
      "We review this Code every two years with our site teams, consultants and a selection of our craft partners, so that it stays practical as well as principled. The date at the top of this page shows when it was last updated.",
    ],
  },
];

export default function SupplierCodePage() {
  return (
    <LegalDoc
      title="Supplier Code of Conduct"
      intro="We build with stone, timber, steel and glass — but above all with people. This Code sets out the minimum standards we expect of everyone who supplies goods or services to Morrow."
      updated="1 December 2026"
      sections={sections}
    />
  );
}
