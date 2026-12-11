import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/lib/constants";

const SECTIONS: LegalSection[] = [
  {
    heading: "What we collect",
    paragraphs: [
      "When you subscribe to the newsletter we collect the email address you enter. When you use the contact form we collect the name, email address and message you provide.",
      "We do not ask for, and do not want, any other personal information through this site.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: [
      "We use your email address to send the newsletter you asked for, and we use your message to reply to you. We do not use your details for anything else.",
    ],
  },
  {
    heading: "What we do not do",
    paragraphs: [
      "We do not sell, rent or trade your details. This site does not run advertising trackers or third-party analytics.",
    ],
  },
  {
    heading: "Cookies and local storage",
    paragraphs: [
      "The only thing this site stores in your browser is your light or dark display preference. No tracking cookies are set.",
    ],
  },
  {
    heading: "External forms and links",
    paragraphs: [
      "Volunteer applications open a Google Form. That form is operated by Google and is covered by Google's own privacy policy, not this one.",
      "Links to resources and social networks lead to sites we do not control and are not responsible for.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      `You can unsubscribe from any newsletter email, or ask us to delete your details, by writing to ${CONTACT_EMAIL}.`,
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Questions about this policy can be sent to ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="11 December 2026"
      draftNote="This is a working draft. It describes how the site currently handles data and has not yet been reviewed by a lawyer."
      sections={SECTIONS}
    />
  );
}
