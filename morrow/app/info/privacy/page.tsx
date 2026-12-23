import type { Metadata } from "next";
import { LegalDoc, type LegalSection } from "@/components/LegalDoc";
import { pageMetadata } from "@/lib/meta";
import { site } from "@/lib/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Statement",
  description:
    "How Morrow Architects handles personal information on this website: what we collect, how we use it, cookies, retention and your rights under India's DPDP Act, 2023.",
  path: "/info/privacy",
});

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `${site.name} ("Morrow", "we", "us") is an architecture and urban-design practice with studios in Bengaluru and Hyderabad, India. This statement explains how we handle personal information collected through this website.`,
      "This is a concept website built to demonstrate a design system; the contact details shown on it are illustrative. For any privacy question, write to us at the email address in the Contact section below.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: ["We only ask for information we actually need, and we collect as little of it as possible:"],
    list: [
      "Information you send us. When you email or call us, we receive what you choose to share — typically your name, contact details, organisation and the content of your message.",
      "Mailing list. The subscribe form on this concept site is a demonstration: the details you type stay in your browser and are not transmitted or stored anywhere. A live version of the site would collect your name, email address and (optionally) your organisation, and would ask for your consent before adding you to the list.",
      "Technical information. Like most websites, our hosting provider may record basic request logs such as your IP address, browser type and the pages requested, for security and reliability. We do not use these logs to identify individuals.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: ["We use personal information only to:"],
    list: [
      "Respond to your enquiry and, if a project follows, to prepare for and deliver it.",
      "Send you our newsletter where you have asked us to (you can unsubscribe at any time using the link in every email).",
      "Keep our website secure, understand at a high level which pages are useful, and meet our legal and accounting obligations.",
    ],
  },
  {
    heading: "Cookies and local storage",
    paragraphs: [
      "This website does not use advertising cookies, tracking pixels or third-party analytics. We store a single value in your browser's session storage to remember that the opening animation has already played during your visit, so it does not repeat on every page. That value is deleted when you close the tab.",
      "If we add privacy-friendly analytics in future, we will update this statement first and, where required, ask for your consent.",
    ],
  },
  {
    heading: "Sharing information",
    paragraphs: [
      "We do not sell, rent or trade personal information. We share it only with service providers who help us run the practice and the website — for example our email, hosting and accounting providers — under contracts that require them to keep it confidential and use it only for the service they provide to us.",
      "We may disclose information if the law requires it, or to protect the rights, property or safety of Morrow, our clients or the public.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Enquiries that do not lead to a project are deleted within twenty-four months. Project records are kept for as long as the project and the law require, and for a reasonable period afterwards so that we can answer questions about buildings we designed. Newsletter details are kept until you unsubscribe.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Under India's Digital Personal Data Protection Act, 2023 — and comparable laws where they apply to you — you may ask us to give you a summary of the personal information we hold about you, to correct or complete it, to erase it, to withdraw consent you previously gave, or to nominate someone to act for you in the event of death or incapacity.",
      "You also have the right to raise a grievance with us first, and afterwards to complain to the Data Protection Board of India. To exercise any of these rights, email us using the contact below. We will respond within thirty days and will ask for enough information to confirm your identity before acting.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use reasonable technical and organisational safeguards to protect personal information against loss, misuse and unauthorised access, including access controls, encryption in transit and limiting who inside the practice can see what. No method of transmission over the internet is completely secure, so please do not send us sensitive documents by ordinary email unless we have agreed a safer route with you.",
    ],
  },
  {
    heading: "Changes to this statement",
    paragraphs: [
      "We review this statement at least once a year and whenever we change how the website works. The date at the top of this page shows when it was last updated. Material changes will be flagged on the home page for a reasonable period.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: [
      `Privacy questions and requests can be sent to ${site.email} with the subject line "Privacy request", or by post to our Bengaluru studio. You can find the address and phone number on the Contact page.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Statement"
      intro="Your trust matters to us. This statement explains, in plain language, what personal information this website collects, why, and the choices you have."
      updated="1 December 2026"
      sections={sections}
    />
  );
}
