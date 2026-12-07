export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  delivery: string;
  badge?: string;
  recommended?: boolean;
  formValue: string;
  suggestedService: string;
  suggestedBudget: string;
  features: string[];
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '₹1,499',
    delivery: '2–3 working days',
    formValue: 'Starter — ₹1,499 onwards',
    suggestedService: 'Landing Page Development',
    suggestedBudget: 'Below ₹2,000',
    features: [
      'Single-page website',
      'Up to five standard content sections',
      'Mobile-responsive design',
      "Client's WhatsApp integration if requested",
      'Google Maps link',
      'Basic technical SEO',
      'One revision',
    ],
  },
  {
    id: 'business',
    name: 'BUSINESS',
    price: '₹2,999',
    delivery: '3–5 working days',
    badge: 'Recommended',
    recommended: true,
    formValue: 'Business — ₹2,999 onwards',
    suggestedService: 'Business Website Development',
    suggestedBudget: '₹2,000–₹5,000',
    features: [
      'Up to five standard pages',
      'Customized website design',
      'Enquiry form integration',
      'Interactive image gallery',
      'Mobile-responsive design',
      'Technical SEO setup',
      'Two revisions',
    ],
  },
  {
    id: 'professional',
    name: 'PROFESSIONAL',
    price: '₹4,999',
    delivery: '5–7 working days',
    formValue: 'Professional — ₹4,999 onwards',
    suggestedService: 'Business Website Development',
    suggestedBudget: '₹5,000–₹10,000',
    features: [
      'Up to eight standard pages',
      'Premium customized design',
      'Restrained custom animations',
      'Basic interactive functionality',
      'Website performance optimization',
      'Technical SEO setup',
      'Three revisions',
      '30-day bug-fix support',
    ],
  },
];

export const maintenancePlan = {
  title: 'Website Maintenance',
  price: 'Starting at ₹499/month',
  formPackageValue: 'Custom Quote',
  formServiceValue: 'Website Maintenance',
  inclusions: [
    'Minor agreed content updates',
    'Basic website functionality checks',
    'Technical assistance within agreed scope',
  ],
  clarifications: [
    'Maintenance scope is agreed separately.',
    'Major design changes are not included.',
    'Advanced development is quoted separately.',
    'Third-party expenses are excluded.',
  ],
};

export const pricingConditions = {
  notices: [
    'Introductory starting prices. Final quotations depend on project scope and requirements.',
    'Domain registration, paid hosting, third-party subscriptions and advanced functionality are quoted separately.',
    'Development timelines begin after requirements, necessary content and advance payment are received.',
  ],
  exclusions: [
    'Complex databases',
    'Real-time booking engines',
    'E-commerce functionality',
    'Payment gateways',
    'User authentication',
    'Advanced backend integrations',
    'Unlimited revisions',
    'Lifetime maintenance',
  ],
};

export const packageFormOptions = [
  'Starter — ₹1,499 onwards',
  'Business — ₹2,999 onwards',
  'Professional — ₹4,999 onwards',
  'Custom Quote',
  'Not Sure Yet',
] as const;

export const budgetFormOptions = [
  'Below ₹2,000',
  '₹2,000–₹5,000',
  '₹5,000–₹10,000',
  '₹10,000+',
  'Not Sure Yet',
] as const;
