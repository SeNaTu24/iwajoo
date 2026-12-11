import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/lib/constants";

const SECTIONS: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      "These terms cover your use of this website. By using the site you accept them. If you do not accept them, please do not use the site.",
    ],
  },
  {
    heading: "Using the site",
    paragraphs: [
      "You may read, share and link to our content. You may not republish it as your own, or use it in a way that suggests iwájóó endorses you, your organisation or your product.",
    ],
  },
  {
    heading: "Our content",
    paragraphs: [
      "The text, design and site code belong to iwájóó. Photography is used under licence and is credited in the image descriptions.",
    ],
  },
  {
    heading: "Volunteering",
    paragraphs: [
      "Volunteer applications are handled through an external Google Form. Submitting an application does not create a contract, an offer of a role, or any obligation on either side.",
    ],
  },
  {
    heading: "External links",
    paragraphs: [
      "Links to other sites are provided for convenience. We do not control those sites and are not responsible for their content or their handling of your data.",
    ],
  },
  {
    heading: "Accuracy",
    paragraphs: [
      "We aim to keep information current, but articles, event details and programme descriptions can change or contain errors. Confirm anything important with us before relying on it.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms. The date at the top of this page shows the most recent revision.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [`Questions about these terms can be sent to ${CONTACT_EMAIL}.`],
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="11 December 2026"
      draftNote="This is a working draft. It has not yet been reviewed by a lawyer."
      sections={SECTIONS}
    />
  );
}
