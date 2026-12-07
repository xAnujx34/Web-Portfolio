export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  category: string;
  projectType: 'Concept Project';
  liveUrl: string;
  displayUrl: string;
  description: string;
  mobileSummary: string;
  screenshotUrl: string;
  screenshotAlt: string;
  features: string[];
  imagePosition: 'left' | 'right';
}

export const projects: ProjectItem[] = [
  {
    id: 'the-pahadi-brew',
    name: 'The Pahadi Brew',
    shortName: 'The Pahadi Brew',
    category: 'Cafe & Restaurant',
    projectType: 'Concept Project',
    liveUrl: 'https://the-pahadi-brew.netlify.app',
    displayUrl: 'the-pahadi-brew.netlify.app',
    description:
      'A modern cafe website inspired by Himalayan hospitality and artisan coffee culture. Designed to showcase menu offerings, create a professional online presence and facilitate customer enquiries.',
    mobileSummary: 'Interactive digital menu & enquiries',
    screenshotUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxpYZTee555-rVIYV5HjUwBvhOSHgds4j5TdQZrh-f2pANFYmLcu_uzNij_PS8qWzRXYRcRptrhTM5uhDE6Dt2028Bw9GlgR4TJdr1k9SFez3ITCDx4f7b1EEFe_w2mstVsbySKI-b4n59ilJ3TCcrSy3MtTMCRGjgA5uAAazEj1Oeu95N7jne5SU2rdaGflltZkVJjN7Tzz-ahr9SpUm-C3iLBe2VfM98h9-OQ2SrtkuyW2JX7TEYVaZqGvU',
    screenshotAlt: 'The Pahadi Brew cafe website concept screenshot',
    features: [
      'Interactive digital menu',
      'Responsive website design',
      'Photo gallery',
      'Customer enquiry integration',
    ],
    imagePosition: 'left',
  },
  {
    id: 'iron-district',
    name: 'IRON DISTRICT',
    shortName: 'IRON DISTRICT',
    category: 'Gym & Fitness',
    projectType: 'Concept Project',
    liveUrl: 'https://iron-district-ddn.netlify.app',
    displayUrl: 'iron-district-ddn.netlify.app',
    description:
      'A bold and modern fitness website designed to showcase training programs, membership packages and free-trial enquiries.',
    mobileSummary: 'Programs, plans & trial passes',
    screenshotUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDNhiFNHk2Vl4k4aNqbvIjczIsBGC5xZJDRsp-t5GVOXqX3wyt8XxmekS5bjp3Kn_4dPz1Loj0HPK3xnFQPkxn-xF1mEKwgKzh8P2CiwPkd67_0xhOxMH3f5Ozazk_kq1wDD25pgkfOkynh7okCvcmsDVbj3sNN8HSceGTINChZr-uBpz1i7OPuCTSrpKUI7-K1vrlcromMP7ADZOeaM_A4eXetz-ajfvVNnXZyjw_WrqHhmt1Vup5kS8fDPv6x8w',
    screenshotAlt: 'IRON DISTRICT gym and fitness website concept screenshot',
    features: [
      'Membership pricing plans',
      'Training program showcases',
      'Responsive design',
      'Free-trial enquiry system',
    ],
    imagePosition: 'right',
  },
  {
    id: 'the-himalayan-hideaway',
    name: 'The Himalayan Hideaway',
    shortName: 'Hideaway',
    category: 'Hospitality & Tourism',
    projectType: 'Concept Project',
    liveUrl: 'https://the-himalayan-hideaway.netlify.app/',
    displayUrl: 'the-himalayan-hideaway.netlify.app',
    description:
      "A premium hospitality website inspired by Uttarakhand's natural beauty and tranquillity. Designed to help homestays showcase accommodation, communicate room details and generate direct booking enquiries.",
    mobileSummary: 'Stay estimator & booking',
    screenshotUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvW_hxF_Uu3TQypEgsKkNJinDKf3H7dLT0uyxytgmnnJ_FMJmrJF2ai5n364e6nJKQuWyAKHgk2vaMVLUKCvRrs23cZS282LGV2uPgcyRrNJyq_nqv8Qz-KTK8KlEl_KtyztuYvwuifwzRY6boInj_WI6XuJegkJmM5sHzdqBvFZIYneEQ4dm4Ki5DpzlBdgLiYzvUxOeju25q6L5zqQVuYM-sNf67xvu3xWcDop86shsiotjZl-44gp_DWlFvLb5q2Ky2',
    screenshotAlt: 'The Himalayan Hideaway homestay website concept screenshot',
    features: [
      'Room showcases',
      'Stay cost estimation',
      'Booking enquiry system',
      'Interactive gallery',
      'Mobile-responsive design',
    ],
    imagePosition: 'left',
  },
];
