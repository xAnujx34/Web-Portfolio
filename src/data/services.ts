export type ServiceIconName =
  | 'storefront'
  | 'mouse-pointer-click'
  | 'refresh-cw'
  | 'wrench'
  | 'layers'
  | 'user-square';

export interface ServiceItem {
  id: string;
  title: string;
  formValue: string;
  description: string;
  icon: ServiceIconName;
}

export const services: ServiceItem[] = [
  {
    id: 'business-website',
    title: 'Business Website Development',
    formValue: 'Business Website Development',
    description:
      'Professional and responsive websites designed around business requirements and customer needs.',
    icon: 'storefront',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    formValue: 'Landing Page Development',
    description:
      'Focused landing pages for services, campaigns, products and promotions.',
    icon: 'mouse-pointer-click',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    formValue: 'Website Redesign',
    description:
      'Modernize existing websites with improved design, usability and responsive layouts.',
    icon: 'refresh-cw',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    formValue: 'Website Maintenance',
    description:
      'Provide agreed content updates, basic technical assistance and functionality checks.',
    icon: 'wrench',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    formValue: 'UI/UX Design',
    description:
      'Design professional, intuitive and visually consistent website interfaces.',
    icon: 'layers',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website Development',
    formValue: 'Portfolio Website Development',
    description:
      'Create personal websites for professionals, freelancers, creators and entrepreneurs.',
    icon: 'user-square',
  },
];

export const serviceFormOptions = [
  'Business Website Development',
  'Landing Page Development',
  'Website Redesign',
  'Website Maintenance',
  'UI/UX Design',
  'Portfolio Website Development',
  'Not Sure Yet',
] as const;

export const businessCategoryOptions = [
  'Cafe & Restaurant',
  'Gym & Fitness',
  'Hospitality & Tourism',
  'Retail & Local Business',
  'Professional Services',
  'Personal Portfolio',
  'Startup',
  'Other',
] as const;
