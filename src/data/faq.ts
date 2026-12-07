export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'cost',
    question: 'How much does a website cost?',
    answer:
      'Introductory website packages start at ₹1,499 for a single-page Starter website, ₹2,999 for a multi-page Business website, and ₹4,999 for the Professional package. Your final quotation depends on the total number of pages, design customization, and any specific features your business needs. Before starting, I share a clear written quote with no hidden fees.',
  },
  {
    id: 'timeline',
    question: 'How long does development take?',
    answer:
      'Standard projects typically take between 2 and 7 working days depending on the package — 2–3 days for Starter, 3–5 days for Business, and 5–7 days for Professional. The timeline officially begins once we finalize the project scope and I receive your business content, images, and the 50% advance payment. Clear communication during review helps keep the launch right on schedule.',
  },
  {
    id: 'domain',
    question: 'Do I need to purchase a domain?',
    answer:
      'Purchasing a custom domain (such as yourbusiness.in or yourbusiness.com) is optional, as static sites can also run on a free subdomain. However, a branded domain is strongly recommended for established businesses because it builds customer trust and looks more professional on cards and social profiles. Domain registration is billed separately in your own name so you retain full ownership.',
  },
  {
    id: 'hosting',
    question: 'Is hosting included?',
    answer:
      'For standard static business websites, reliable free hosting options (such as Netlify) may be available and I can assist with setting up deployment for you. If your website requires paid hosting, custom email mailboxes, or third-party subscriptions, those costs are quoted separately. I will always explain the available hosting options clearly so you can pick what fits your budget.',
  },
  {
    id: 'mobile',
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes — every package includes a fully responsive, mobile-first website design built from the ground up for smartphones, tablets, and desktops. Because most local customers in India browse business websites on their phones, typography, buttons, navigation menus, and images are carefully tested across screen sizes so the experience stays clean and easy to use.',
  },
  {
    id: 'revisions',
    question: 'How many revisions are included?',
    answer:
      'The Starter package includes one agreed revision round, Business includes two revisions, and Professional includes three revisions within the approved project scope. Once the initial preview is ready, you can review the layout, text, and visuals and share consolidated feedback for adjustments. Extra changes or new features outside the agreed scope can still be added for an additional quote.',
  },
  {
    id: 'payment',
    question: 'How does payment work?',
    answer:
      'Payments are split into two simple milestones to keep the process transparent and fair for both sides. A 50% advance payment is required after scope approval before design and development begin, and the remaining 50% is due once you review and approve the completed website preview, right before final deployment and handover.',
  },
  {
    id: 'updates',
    question: 'Can I request updates after launch?',
    answer:
      'Yes, you can easily request updates whenever your menu, pricing, photos, or business information change. You can either opt for the optional Website Maintenance plan starting at ₹499/month for minor agreed content updates and basic checks, or request occasional one-time updates quoted according to the work involved.',
  },
  {
    id: 'location',
    question: 'Do you work with businesses outside Uttarakhand?',
    answer:
      'Yes. While I am based in Dehradun, Uttarakhand, I work remotely with small businesses, startups, cafes, gyms, homestays, and independent professionals across India. Everything from requirement discussions and live preview reviews to final website handover is handled smoothly online via email.',
  },
  {
    id: 'contact',
    question: 'How can I contact you?',
    answer:
      'You can reach me directly by submitting your project details through the enquiry form in the Contact section below, or by emailing anujlingwal1234@outlook.com. Share a brief overview of your business, the pages you have in mind, and your preferred package so I can reply with clear next steps and a tailored quotation.',
  },
];
