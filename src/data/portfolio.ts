export type Discipline = 'UI/UX' | 'Graphic Design' | 'Web Solutions';

export interface CaseStudyMetric {
  label: string;
  value: string;
  context: string;
}

export interface CaseStudyPaletteToken {
  name: string;
  hex: string;
}

export interface ShowcaseFrame {
  id: string;
  index: string;
  title: string;
  caption: string;
  discipline: Discipline;
  format: string;
  year: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
  linkedCaseStudyId: string;
  linkedCategoryId: string;
  linkedItemId: string;
  externalUrl?: string;
}

export interface PortfolioDirectoryItem {
  id: string;
  name: string;
  description: string;
  previewImage: string;
  imageAlt: string;
  format: string;
  linkedCaseStudyId: string;
  linkedShowcaseFrameId?: string;
}

export interface PortfolioCategoryGroup {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  discipline: Discipline;
  previewImage: string;
  items: PortfolioDirectoryItem[];
}

export interface CaseStudyGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ResumeEntry {
  year: string;
  title: string;
  org: string;
  desc: string;
}

export interface SkillItem {
  name: string;
  pct: number;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  primaryDiscipline: Discipline;
  disciplines: Discipline[];
  year: string;
  client: string;
  location: string;
  role: string;
  gridLayout: 'wide' | 'square';
  aspectClass: string;
  coverImage: string;
  imageAlt: string;
  gallery: CaseStudyGalleryItem[];
  summary: string;
  challenge: string;
  solution: string;
  craftNotes: string;
  typographyPair: string;
  palette: CaseStudyPaletteToken[];
  deliverables: string[];
  metrics: CaseStudyMetric[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  externalLink?: {
    label: string;
    href: string;
  };
}

export const PROFILE_INFO = {
  name: 'Ragim Maskey',
  role: 'UI/UX & Graphic Designer',
  address: 'Bafal, Kathmandu, Nepal',
  email: 'ragimmaskey@gmail.com',
  phone: '9840411354',
  availability: 'Freelance & Full-time',
  bio: "I'm Ragim Maskey, a Kathmandu-based UI/UX and graphic designer with over 5 years of experience across product design, branding, and motion graphics. I currently design web and mobile interfaces at Dibtech Business Solutions — including a complete Android POS system and a Barber POS application — and I build WordPress sites with Elementor and WooCommerce. I hold a Master of Computer Science and take work from research and wireframes through to pixel-perfect, developer-ready designs.",
  githubUrl: 'https://github.com/Ragim1/Profile',
};

export const STUDIO_MEDIA = {
  heroPortrait: '/src/assets/images/profile/hero-2.png',
  avatarIllustrated: '/src/assets/images/profile/hero-1.png',
  aboutWorkspace: '/src/assets/images/about_studio_workspace_1795673552381.jpg',
};

export const SHOWCASE_FRAMES: ShowcaseFrame[] = [
  {
    id: 'frame-blood-donation-uiux',
    index: '01',
    title: 'Saving Lives with Design — Blood Donation Platform UI/UX',
    caption:
      'Mobile and web blood bank UI streamlining donor onboarding, urgent blood-type requests, and rapid life-saving coordination.',
    discipline: 'UI/UX',
    format: 'Mobile App & Platform UI · Figma',
    year: '2025',
    image: '/src/assets/images/behance_blood_cover.png',
    imageAlt: 'Blood Bank Donate blood, Donate life mobile platform UI/UX design',
    imageFit: 'contain',
    imageBgClass: 'bg-white p-3',
    linkedCaseStudyId: 'blood-donation-platform-uiux',
    linkedCategoryId: 'app-web-interface',
    linkedItemId: 'blood-bank-ui',
    externalUrl:
      'https://www.behance.net/gallery/229559737/Saving-Lives-with-Design-Blood-Donation-Platform-UIUX',
  },
  {
    id: 'frame-dating-app-uiux',
    index: '02',
    title: 'Connecting Hearts — Dating App UI/UX Design',
    caption:
      'Expressive mobile onboarding and personality-driven match discovery designed with warm rose-magenta hierarchy.',
    discipline: 'UI/UX',
    format: 'Mobile App UI/UX · Onboarding & Flows',
    year: '2025',
    image: '/src/assets/images/behance_dating_cover.jpg',
    imageAlt: 'Connecting Hearts Dating App onboarding UI mobile screens',
    imageFit: 'contain',
    imageBgClass: 'bg-white p-3',
    linkedCaseStudyId: 'connecting-hearts-dating-ui',
    linkedCategoryId: 'branding-media-platforms',
    linkedItemId: 'dating-app-ui',
    externalUrl:
      'https://www.behance.net/gallery/217114365/Connecting-Hearts-A-Bold-New-Take-on-Dating-App-Design',
  },
  {
    id: 'frame-ngo-website-uiux',
    index: '03',
    title: 'Bringing Joy to Every Child — NGO Website UI/UX',
    caption:
      'Compassionate web experience for children with special needs, pairing mission storytelling with clear charity project cards.',
    discipline: 'UI/UX',
    format: 'NGO Web UI/UX · Responsive Desktop',
    year: '2025',
    image: '/src/assets/images/behance_ngo_cover.png',
    imageAlt: 'Bringing Joy to Every Child NGO website UI/UX design on laptops',
    imageFit: 'contain',
    imageBgClass: 'bg-white p-2',
    linkedCaseStudyId: 'ngo-website-uiux',
    linkedCategoryId: 'app-web-interface',
    linkedItemId: 'samrat-ui',
    externalUrl:
      'https://www.behance.net/gallery/218430725/Bringing-Joy-to-Every-Child-NGO-Website-UIUX',
  },
  {
    id: 'frame-travel-website-uiux',
    index: '04',
    title: 'Explore the World — Travel Website UI/UX',
    caption:
      'Editorial travel booking web interface uniting scenic destination discovery with a multi-tab tours, hotels, and package search engine.',
    discipline: 'UI/UX',
    format: 'Travel Web UI/UX · Booking Engine',
    year: '2025',
    image: '/src/assets/images/behance_travel_cover.jpg',
    imageAlt: 'Explore the World travel website UI/UX design displayed on laptop',
    linkedCaseStudyId: 'explore-world-travel-ui',
    linkedCategoryId: 'app-web-interface',
    linkedItemId: 'bookme-world-ui',
    externalUrl:
      'https://www.behance.net/gallery/217518065/Explore-the-World-UIUX-Design-for-a-Travel-Website',
  },
  {
    id: 'frame-iptv-ui-design',
    index: '05',
    title: 'IPTV UI Design — Smart TV & Channel Interface',
    caption:
      '10-foot living room launcher and live channel guide engineered for rapid D-pad navigation, VOD browsing, and instant playback.',
    discipline: 'UI/UX',
    format: 'Smart TV & IPTV Interface · 10-Foot UI',
    year: '2024',
    image: '/src/assets/images/behance_iptv_cover.jpg',
    imageAlt: 'IPTV UI Design smart television launcher, movies catalog, and channel list screens',
    linkedCaseStudyId: 'iptv-ui-design-behance',
    linkedCategoryId: 'branding-media-platforms',
    linkedItemId: 'iptv-ui',
    externalUrl: 'https://www.behance.net/gallery/203602459/IPTV-UI-Design',
  },
  {
    id: 'frame-live-tv-streaming',
    index: '06',
    title: 'Live TV Streaming — Mobile App UI/UX Design',
    caption:
      'End-to-end mobile live television streaming app featuring onboarding, favorite channels, TV guide schedules, and Nepali broadcast feeds.',
    discipline: 'UI/UX',
    format: 'Mobile Streaming App · iOS & Android UI',
    year: '2024',
    image: '/src/assets/images/behance_livetv_cover.jpg',
    imageAlt: 'Live TV Streaming mobile application screens showing login, TV guide, and favorite channels',
    linkedCaseStudyId: 'live-tv-streaming-uiux',
    linkedCategoryId: 'branding-media-platforms',
    linkedItemId: 'rodhiflix-ui',
    externalUrl:
      'https://www.behance.net/gallery/202899621/Live-TV-Streaming-UIUX-Design',
  },
  {
    id: 'frame-cocacola-nepal',
    index: '07',
    title: 'Coca-Cola Nepal — Microsite & Mobile UX',
    caption:
      'Consumer loyalty microsite, QR bottle-scan promotions, and Kathmandu store locator flows designed with bold campaign visual hierarchy.',
    discipline: 'UI/UX',
    format: 'Microsite UI/UX · Campaign Visuals',
    year: '2024—2025',
    image: '/src/assets/images/repo_cocacola_mobile_1795674992140.jpg',
    imageAlt: 'Coca-Cola Nepal mobile app and microsite screens',
    linkedCaseStudyId: 'cocacola-nepal-mobile',
    linkedCategoryId: 'app-web-interface',
    linkedItemId: 'coca-cola-nepal',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategoryGroup[] = [
  {
    id: 'app-web-interface',
    index: '01',
    shortLabel: '01. App & Web UI',
    title: 'Application & Web Interface Design',
    subtitle:
      'End-to-end product screens, microsites, and booking experiences engineered for clarity.',
    discipline: 'UI/UX',
    previewImage: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
    items: [
      {
        id: 'caro-ui',
        name: 'Caro UI',
        description: 'Application interface design',
        previewImage: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
        imageAlt: 'Caro UI application interface screens',
        format: 'Application Interface Design · Figma',
        linkedCaseStudyId: 'caro-blood-bank-ui',
        linkedShowcaseFrameId: 'frame-bloodbank-caro',
      },
      {
        id: 'blood-bank-ui',
        name: 'Blood Bank UI',
        description: 'Blood donation and management interface',
        previewImage: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
        imageAlt: 'Blood Bank donation and donor management UI',
        format: 'Healthcare Dashboard & Mobile UI',
        linkedCaseStudyId: 'caro-blood-bank-ui',
        linkedShowcaseFrameId: 'frame-bloodbank-caro',
      },
      {
        id: 'bookme-world-ui',
        name: 'BookMe World UI',
        description: 'Booking platform interface',
        previewImage: '/src/assets/images/regenerated_image_1795679427475.png',
        imageAlt: 'BookMe World booking platform interface screens',
        format: 'Booking Platform UI · Web & Responsive',
        linkedCaseStudyId: 'travel-tour-booking',
        linkedShowcaseFrameId: 'frame-travel-booking',
      },
      {
        id: 'samrat-ui',
        name: 'Samrat UI',
        description: 'Web and application interface design',
        previewImage: '/src/assets/images/project_softone_ui_1795673550877.jpg',
        imageAlt: 'Samrat UI web and application interface design',
        format: 'Web & App Interface System',
        linkedCaseStudyId: 'samrat-web-ui',
      },
      {
        id: 'coca-cola-nepal',
        name: 'Coca-Cola Nepal',
        description: 'Microsite UI/UX design',
        previewImage: '/src/assets/images/repo_cocacola_mobile_1795674992140.jpg',
        imageAlt: 'Coca-Cola Nepal microsite UI/UX design',
        format: 'Microsite UI/UX · Campaign Flow',
        linkedCaseStudyId: 'cocacola-nepal-mobile',
        linkedShowcaseFrameId: 'frame-cocacola-nepal',
      },
    ],
  },
  {
    id: 'branding-media-platforms',
    index: '02',
    shortLabel: '02. Branding & Media',
    title: 'Creative Branding & Media Platforms',
    subtitle:
      'Streaming platforms, IPTV applications, mobile dating experiences, and logo development.',
    discipline: 'UI/UX',
    previewImage: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
    items: [
      {
        id: 'rodhiflix-ui',
        name: 'Rodhiflix UI',
        description: 'Streaming platform interface design',
        previewImage: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
        imageAlt: 'Rodhiflix streaming platform interface design',
        format: 'Streaming Platform UI · TV & Tablet',
        linkedCaseStudyId: 'rodhiflix-iptv-platform',
        linkedShowcaseFrameId: 'frame-rodhiflix-iptv',
      },
      {
        id: 'logo-design',
        name: 'Eye Wears — Brand Identity & Logo Mockups',
        description: 'Optical eyewear brand identity, emblem construction, and clinic mockups',
        previewImage: '/src/assets/images/behance_eyewears_cover.jpg',
        imageAlt: 'Eye Wears optical brand identity logo, color codes 15A9F1 and 0C5FA3, and clinic mockups',
        format: 'Brand Identity · Logo Mockups',
        linkedCaseStudyId: 'eyewears-optical-identity',
      },
      {
        id: 'dating-app-ui',
        name: 'Dating App UI',
        description: 'Mobile application interface design',
        previewImage: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        imageAlt: 'Dating App mobile application interface design',
        format: 'Mobile Application UI · Figma',
        linkedCaseStudyId: 'rodhiflix-iptv-platform',
      },
      {
        id: 'iptv-ui',
        name: 'IPTV UI',
        description: 'IPTV application and user interface design',
        previewImage: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
        imageAlt: 'IPTV application and channel guide user interface',
        format: 'IPTV Set-Top & Mobile UI',
        linkedCaseStudyId: 'rodhiflix-iptv-platform',
        linkedShowcaseFrameId: 'frame-rodhiflix-iptv',
      },
    ],
  },
  {
    id: 'graphic-media-production',
    index: '03',
    shortLabel: '03. Graphic & TVC',
    title: 'Graphic Design & Media Production',
    subtitle:
      'Promotional ads, digital signage, social campaigns, TV commercial (TVC) production, and brand assets.',
    discipline: 'Graphic Design',
    previewImage: '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
    items: [
      {
        id: 'promotional-ads',
        name: 'Promotional advertisements',
        description: 'Print and digital campaign layouts for brand launches',
        previewImage: '/src/assets/images/showcase_pulukisi_poster_1795674272443.jpg',
        imageAlt: 'Promotional advertisement layout and poster design',
        format: 'Promotional Print & Digital Ads',
        linkedCaseStudyId: 'graphic-tvc-production',
      },
      {
        id: 'digital-signage',
        name: 'Digital signage designs',
        description: 'Large-format display visuals and retail screen graphics',
        previewImage: '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
        imageAlt: 'Digital signage display visuals and studio posters',
        format: 'Digital Signage · Retail Displays',
        linkedCaseStudyId: 'graphic-tvc-production',
      },
      {
        id: 'social-creatives',
        name: 'Social media creatives and advertising campaigns',
        description: 'Campaign carousels, social ads, and animated GIF visuals',
        previewImage: '/src/assets/images/repo_cocacola_mobile_1795674992140.jpg',
        imageAlt: 'Social media campaign creatives and mobile ad visuals',
        format: 'Social Campaign Creatives & GIFs',
        linkedCaseStudyId: 'graphic-tvc-production',
      },
      {
        id: 'tvc-production',
        name: 'TV commercial (TVC) design and visual production',
        description: 'Motion graphics and broadcast media spots in After Effects',
        previewImage: '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
        imageAlt: 'TV commercial motion graphics and video production workstation',
        format: 'TVC Motion Graphics · After Effects',
        linkedCaseStudyId: 'graphic-tvc-production',
      },
      {
        id: 'marketing-assets',
        name: 'Marketing materials and digital brand assets',
        description: 'Brochures, packaging, flyers, and collateral kits',
        previewImage: '/src/assets/images/project_lakhe_pulukisi_1795673551280.jpg',
        imageAlt: 'Marketing materials and digital brand visual assets',
        format: 'Brand Collateral & Packaging',
        linkedCaseStudyId: 'branding-logo-identity',
      },
    ],
  },
  {
    id: 'current-uiux-dev',
    index: '04',
    shortLabel: '04. Current Projects',
    title: 'Current UI/UX & Development Projects',
    subtitle:
      'Active Android application UI, Barber Web Ordering & POS UI, system refinements, and WordPress builds.',
    discipline: 'UI/UX',
    previewImage: '/src/assets/images/repo_barber_pos_1795674991654.jpg',
    items: [
      {
        id: 'android-application-ui',
        name: 'Android Application UI',
        description: 'Designing mobile application interfaces and user experiences',
        previewImage: '/src/assets/images/repo_android_pos_1795674991024.jpg',
        imageAlt: 'Android application and POS UI screens',
        format: 'Android Mobile & Touch POS UI',
        linkedCaseStudyId: 'android-pos-system',
        linkedShowcaseFrameId: 'frame-android-pos',
      },
      {
        id: 'barber-web-pos-ui',
        name: 'Barber Web Ordering & POS UI',
        description: 'Designing web-based ordering and point-of-sale interfaces',
        previewImage: '/src/assets/images/repo_barber_pos_1795674991654.jpg',
        imageAlt: 'Barber Web Ordering and POS UI screens',
        format: 'Web Ordering & POS Interface · Figma',
        linkedCaseStudyId: 'barber-pos-application',
        linkedShowcaseFrameId: 'frame-barber-pos',
      },
      {
        id: 'ongoing-system-ui',
        name: 'Ongoing System UI Improvements',
        description:
          'Updating, refining and improving existing system interfaces and user experiences',
        previewImage: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        imageAlt: 'System UI component refinements and interface audit',
        format: 'System UI Refinements & Audits',
        linkedCaseStudyId: 'android-pos-system',
        linkedShowcaseFrameId: 'frame-android-pos',
      },
      {
        id: 'wordpress-dev-current',
        name: 'WordPress Development',
        description: 'Building single-page websites and e-commerce websites',
        previewImage: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
        imageAlt: 'WordPress single-page and e-commerce website builds',
        format: 'WordPress · Elementor & WooCommerce',
        linkedCaseStudyId: 'wordpress-web-development',
      },
    ],
  },
  {
    id: 'website-development',
    index: '05',
    shortLabel: '05. Website Dev',
    title: 'Website Development',
    subtitle:
      'WordPress single-page and e-commerce sites, responsive engineering, and UI/UX customization.',
    discipline: 'Web Solutions',
    previewImage: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
    items: [
      {
        id: 'wp-single-page',
        name: 'WordPress single-page websites',
        description: 'Fast editorial landing experiences built with Elementor',
        previewImage: '/src/assets/images/repo_travel_platform_1795674992715.jpg',
        imageAlt: 'WordPress single-page landing website layout',
        format: 'WordPress · Elementor Single-Page',
        linkedCaseStudyId: 'wordpress-web-development',
      },
      {
        id: 'wp-ecommerce',
        name: 'WordPress e-commerce websites',
        description: 'Custom WooCommerce storefronts and checkout customization',
        previewImage: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
        imageAlt: 'WordPress WooCommerce e-commerce storefront across desktop and mobile',
        format: 'WordPress · WooCommerce Storefront',
        linkedCaseStudyId: 'wordpress-web-development',
      },
      {
        id: 'responsive-web-dev',
        name: 'Responsive website design and development',
        description: 'Mobile-first layouts engineered for cross-device clarity',
        previewImage: '/src/assets/images/regenerated_image_1795679427475.png',
        imageAlt: 'Responsive desktop, tablet, and mobile web platform',
        format: 'Responsive Multi-Device Web',
        linkedCaseStudyId: 'wordpress-web-development',
        linkedShowcaseFrameId: 'frame-travel-booking',
      },
      {
        id: 'uiux-implementation',
        name: 'UI/UX implementation and interface customization',
        description: 'Translating Figma specifications into clean HTML/CSS and CMS themes',
        previewImage: '/src/assets/images/project_kathmandu_web_1795673551067.jpg',
        imageAlt: 'Custom UI/UX implementation and theme customization',
        format: 'Figma-to-Code · HTML/CSS & Themes',
        linkedCaseStudyId: 'wordpress-web-development',
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'barber-pos-application',
    index: '01',
    title: 'Barber Web Ordering & POS UI',
    subtitle: 'Web-based appointment ordering, stylist queue management, and rapid service checkout',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX', 'Web Solutions'],
    year: '2025—Present',
    client: 'Dibtech Business Solutions',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX & Graphic Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/9]',
    coverImage: '/src/assets/images/repo_barber_pos_1795674991654.jpg',
    imageAlt: 'Barber POS application booking and checkout screens',
    gallery: [
      {
        src: '/src/assets/images/repo_barber_pos_1795674991654.jpg',
        alt: 'Barber POS appointment calendar and tablet checkout',
        caption: '01. Appointment schedule, stylist queue, and live checkout drawer',
      },
      {
        src: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        alt: 'UI component specification and state tokens',
        caption: '02. Standardized Figma component states for developer handoff',
      },
    ],
    summary:
      'Designed an end-to-end Barber Web Ordering & POS application at Dibtech Business Solutions, unifying walk-in queue tracking, web-based client booking, add-on retail items, and instant receipt checkout.',
    challenge:
      'Salon staff juggle live chair assignments and multi-service billing simultaneously; cluttered desktop POS tables slow down front-desk checkout during peak hours.',
    solution:
      'Structured a split-pane operational screen separating chronological appointment blocks from an active stylist availability rail and a persistent touch-ready checkout summary.',
    craftNotes:
      'Calibrated warm gold focus highlights against dark charcoal surfaces with generous 48px touch targets for effortless tablet and counter monitor use.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans · JetBrains Mono',
    palette: [
      { name: 'Charcoal Counter', hex: '#0D0D10' },
      { name: 'Surface Slate', hex: '#18181D' },
      { name: 'Brass Gold', hex: '#D4A017' },
      { name: 'Ivory Text', hex: '#F4F4F5' },
    ],
    deliverables: [
      'Figma User Flows & Interactive Prototypes',
      'Web-Based Client Ordering & Booking UI',
      'Appointment & Stylist Queue POS Screens',
      'Developer-Ready Component Specifications',
    ],
    metrics: [
      { label: 'Checkout Flow', value: '2 Taps', context: 'Streamlined service-to-receipt payment' },
      { label: 'UI Consistency', value: '100%', context: 'Unified tokenized Figma component kit' },
      { label: 'Target Devices', value: 'Web + POS', context: 'Desktop monitor, browser & counter tablet' },
    ],
  },
  {
    id: 'android-pos-system',
    index: '02',
    title: 'Android Application & POS System UI',
    subtitle: 'Complete Android mobile and point-of-sale architecture revamped for navigation clarity',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2025—Present',
    client: 'Dibtech Business Solutions',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX & Graphic Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/repo_android_pos_1795674991024.jpg',
    imageAlt: 'Android POS system interface screens',
    gallery: [
      {
        src: '/src/assets/images/repo_android_pos_1795674991024.jpg',
        alt: 'Android POS tablet interface displaying category grid and order summary',
        caption: '01. Revamped category navigation and instant order calculation',
      },
      {
        src: '/src/assets/images/project_softone_ui_1795673550877.jpg',
        alt: 'Ongoing system UI improvements and reporting workspace',
        caption: '02. Ongoing system UI improvements & analytics consistency',
      },
    ],
    summary:
      'Designed and continuously improved a complete Android Application & POS system for retail and hospitality counters, streamlining navigation hierarchy, category switching, and real-time order calculation.',
    challenge:
      'Legacy POS layouts suffered from buried navigation menus, inconsistent button styling, and small tap targets that caused cashier input errors during rush periods.',
    solution:
      'Rebuilt the information architecture around top-level category tabs, scannable product tiles, and a locked right-hand order summary with an unmistakable primary payment action.',
    craftNotes:
      'Applied tabular numerals across every line item, subtotal, tax line, and grand total so cashiers can verify totals at a single glance.',
    typographyPair: 'Plus Jakarta Sans · JetBrains Mono (Tabular)',
    palette: [
      { name: 'Matte Terminal', hex: '#09090B' },
      { name: 'Tile Surface', hex: '#16161B' },
      { name: 'Checkout Saffron', hex: '#F2B705' },
      { name: 'Crisp White', hex: '#F4F4F5' },
    ],
    deliverables: [
      'Android Application UI & System Revamp',
      'Ongoing System UI Improvements & Audits',
      'Item Catalog & Modifier Modal System',
      'Pixel-Perfect Engineering Handoff',
    ],
    metrics: [
      { label: 'Navigation Depth', value: '1 Level', context: 'Eliminated nested sub-menu hunting' },
      { label: 'Touch Targets', value: '48dp+', context: 'Android ergonomic sizing' },
      { label: 'Visual Audit', value: 'AA', context: 'High-contrast indoor & daylight legibility' },
    ],
  },
  {
    id: 'cocacola-nepal-mobile',
    index: '03',
    title: 'Coca-Cola Nepal — Microsite & Mobile UX',
    subtitle: 'Campaign microsite UI/UX, QR scan-and-win flows, and retail locator experience',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design', 'UI/UX'],
    year: '2024—2025',
    client: 'Campaign & Microsite UI/UX',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX & Graphic Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/repo_cocacola_mobile_1795674992140.jpg',
    imageAlt: 'Coca-Cola Nepal mobile app and microsite screens',
    gallery: [
      {
        src: '/src/assets/images/repo_cocacola_mobile_1795674992140.jpg',
        alt: 'Coca-Cola Nepal mobile rewards and QR bottle scan screens',
        caption: '01. Rewards ledger, festival offers, and QR bottle scan flow',
      },
      {
        src: '/src/assets/images/showcase_brand_identity_1795674272220.jpg',
        alt: 'Campaign print and brand visual guidelines',
        caption: '02. Supporting visual identity and print guidelines',
      },
    ],
    summary:
      'Crafted an interactive campaign microsite and mobile engagement experience tailored for Coca-Cola Nepal consumers, connecting festival promotions, instant QR bottle scanning, and Kathmandu partner store discovery.',
    challenge:
      'Seasonal beverage campaigns often rely on fragmented microsites; users need an immediate, rewarding mobile flow from physical bottle scan to prize redemption.',
    solution:
      'Paired iconic crimson brand energy with clean warm-ivory cards, clear points progress indicators, and an integrated Kathmandu retail locator map.',
    craftNotes:
      'Combined graphic campaign art direction with disciplined mobile UX patterns so promotional banners remain scannable without obscuring core actions.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans',
    palette: [
      { name: 'Campaign Crimson', hex: '#DC2626' },
      { name: 'Warm Cream', hex: '#F5EFE6' },
      { name: 'Basalt Shadow', hex: '#121216' },
      { name: 'Ink Charcoal', hex: '#18181B' },
    ],
    deliverables: [
      'Microsite UI/UX Wireframes & High-Fidelity Screens',
      'Festival Campaign Banner & Card Art Direction',
      'QR Scan & Store Locator User Flows',
      'Social & Motion Promo Visual Assets',
    ],
    metrics: [
      { label: 'Scan-to-Claim', value: '3 Steps', context: 'QR scan to instant reward wallet' },
      { label: 'Campaign Assets', value: 'Multi-Channel', context: 'Microsite + mobile + print parity' },
      { label: 'Prototype Tool', value: 'Figma', context: 'Interactive clickable flow' },
    ],
  },
  {
    id: 'travel-tour-booking',
    index: '04',
    title: 'BookMe World & Travel Booking UI',
    subtitle: 'Booking platform architecture, Himalayan itinerary comparison, and responsive web UI',
    primaryDiscipline: 'Web Solutions',
    disciplines: ['Web Solutions', 'UI/UX'],
    year: '2025',
    client: 'BookMe World & Nepal Tourism',
    location: 'Kathmandu, Nepal',
    role: 'Web Designer & WordPress Developer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/9]',
    coverImage: '/src/assets/images/regenerated_image_1795679427475.png',
    imageAlt: 'Kailash Mansarovar Yatra travel and tour booking platform interface',
    gallery: [
      {
        src: '/src/assets/images/regenerated_image_1795679427475.png',
        alt: 'Kailash Mansarovar Yatra tour package, itinerary, and booking UI screens',
        caption: '01. Mount Kailash & Kailash Mansarovar Yatra tour booking experience',
      },
      {
        src: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
        alt: 'Responsive desktop and mobile views',
        caption: '02. Responsive desktop and mobile booking layout',
      },
    ],
    summary:
      'Designed and built booking platform interfaces for BookMe World and Nepal tour operators, featuring clear itinerary breakdowns, departure date selectors, and streamlined reservation forms.',
    challenge:
      'Travel and booking portals frequently overwhelm visitors with cluttered filters and hidden pricing, leading to high inquiry drop-off.',
    solution:
      'Created scannable package cards paired with a single-row search bar and accordion itinerary timeline ready for WordPress, Elementor, and WooCommerce.',
    craftNotes:
      'Balanced sweeping Himalayan photography with crisp whitespace and clear primary booking triggers across desktop and mobile viewports.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans',
    palette: [
      { name: 'Alpine Slate', hex: '#0F172A' },
      { name: 'Glacier White', hex: '#F8FAFC' },
      { name: 'Expedition Blue', hex: '#2563EB' },
      { name: 'Deep Obsidian', hex: '#070709' },
    ],
    deliverables: [
      'BookMe World & Travel Platform UI in Figma',
      'WordPress + Elementor Custom Sections',
      'WooCommerce Tour Booking & Inquiry Forms',
      'Cross-Device Responsive QA',
    ],
    metrics: [
      { label: 'Core Stack', value: 'Elementor', context: 'WordPress + WooCommerce ready' },
      { label: 'Search Flow', value: 'Single Bar', context: 'Destination, date & group size' },
      { label: 'Responsive', value: '100%', context: 'Mobile, tablet & desktop verified' },
    ],
  },
  {
    id: 'rodhiflix-iptv-platform',
    index: '05',
    title: 'Rodhiflix UI, IPTV & Media Platforms',
    subtitle: 'Streaming platform UI, live IPTV channel guides, and consumer mobile app experiences',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX', 'Graphic Design'],
    year: '2023—2025',
    client: 'Classictech & Media Platform Studies',
    location: 'Kathmandu, Nepal',
    role: 'Sr. Graphic & UI/UX Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/9]',
    coverImage: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
    imageAlt: 'Rodhiflix streaming media platform and IPTV interface',
    gallery: [
      {
        src: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
        alt: 'Rodhiflix and IPTV live channel grid on smart TV and tablet',
        caption: '01. Rodhiflix streaming catalog and IPTV live channel guide',
      },
      {
        src: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        alt: 'Dark-mode focus states and media UI cards',
        caption: '02. 10-foot TV remote focus states and dark-mode UI tokens',
      },
    ],
    summary:
      'Designed streaming and entertainment product interfaces including Rodhiflix UI, IPTV set-top/mobile applications, and Dating App UI—prioritizing effortless content discovery across TV, tablet, and phone screens.',
    challenge:
      'Media and IPTV applications require high-contrast dark surfaces that work equally well from across a living room on a TV remote and up close via mobile touch.',
    solution:
      'Built clear focus-ring navigation, scannable EPG time-grid schedules, and bold poster artwork framing paired with fluid mobile gesture cards.',
    craftNotes:
      'Calibrated dark-mode luminance deltas and warm saffron active highlights so selected channels and shows read unmistakably on large screens.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans',
    palette: [
      { name: 'Cinema Black', hex: '#070709' },
      { name: 'Player Slate', hex: '#141418' },
      { name: 'Focus Gold', hex: '#F2B705' },
      { name: 'Subtitle Gray', hex: '#A1A1AA' },
    ],
    deliverables: [
      'Rodhiflix Streaming Platform UI',
      'IPTV Set-Top Box & Companion Mobile UI',
      'Dating App Mobile Swipe & Profile Flows',
      'Dark-Mode Media Component Library',
    ],
    metrics: [
      { label: 'Platforms', value: 'TV + Mobile', context: 'Unified IPTV and companion app UX' },
      { label: 'Focus Clarity', value: 'WCAG AA', context: 'High-contrast 10-foot TV navigation' },
      { label: 'Design Tools', value: 'Figma / XD', context: 'Interactive media prototypes' },
    ],
  },
  {
    id: 'caro-blood-bank-ui',
    index: '06',
    title: 'Caro UI & Blood Bank Management UI',
    subtitle: 'Mobile and web utility interfaces for blood donation coordination and Caro workflows',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2024—2025',
    client: 'Healthcare & Application UI Studies',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
    imageAlt: 'Caro UI and Blood Bank management application interfaces',
    gallery: [
      {
        src: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
        alt: 'Blood Bank donor hub and Caro UI across mobile and tablet',
        caption: '01. Blood Bank donor eligibility hub and Caro mobile app views',
      },
      {
        src: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        alt: 'Form validation and status indicator system',
        caption: '02. Blood-type inventory badges and action cards',
      },
    ],
    summary:
      'Designed Caro UI and Blood Bank UI to simplify critical healthcare and everyday mobile workflows—connecting blood donors, emergency stock visibility, and appointment scheduling inside one calm interface.',
    challenge:
      'Emergency blood management and utility apps often fail users under stress when critical donor availability and contact actions are buried behind multi-page tables.',
    solution:
      'Elevated urgent inventory counts, donor blood-group filters, and one-tap contact/schedule cards directly onto the primary hub view.',
    craftNotes:
      'Paired explicit text status labels alongside crimson emergency accents for accessible color-blind readability.',
    typographyPair: 'Plus Jakarta Sans · JetBrains Mono',
    palette: [
      { name: 'Obsidian Slate', hex: '#09090B' },
      { name: 'Card Surface', hex: '#151519' },
      { name: 'Donor Crimson', hex: '#DC2626' },
      { name: 'Ivory Ink', hex: '#F4F4F5' },
    ],
    deliverables: [
      'Caro UI Application Screens & Flows',
      'Blood Bank Donor & Inventory Dashboard',
      'Emergency Request & Scheduling Prototypes',
      'Responsive Tablet & Smartphone Layouts',
    ],
    metrics: [
      { label: 'Emergency Action', value: '1 Tap', context: 'Direct donor contact & booking' },
      { label: 'Screen Coverage', value: '30+ Views', context: 'Mobile + tablet responsive parity' },
      { label: 'Accessibility', value: 'Text + Hue', context: 'Explicit labels on every alert' },
    ],
  },
  {
    id: 'samrat-web-ui',
    index: '07',
    title: 'Samrat UI — Web & Application Interface',
    subtitle: 'Cohesive web and application interface system crafted for multi-device consistency',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX', 'Web Solutions'],
    year: '2024—2025',
    client: 'Samrat Digital Product',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/project_softone_ui_1795673550877.jpg',
    imageAlt: 'Samrat UI web and application interface design',
    gallery: [
      {
        src: '/src/assets/images/project_softone_ui_1795673550877.jpg',
        alt: 'Samrat UI web and application dashboard workspace',
        caption: '01. Web dashboard hierarchy and tokenized typography scale',
      },
      {
        src: '/src/assets/images/showcase_ui_components_1795674271181.jpg',
        alt: 'Component specifications and dark UI patterns',
        caption: '02. Reusable form, table, and navigation components',
      },
    ],
    summary:
      'Designed Samrat UI across both web and companion application views, establishing unified navigation patterns, structured data views, and clean visual hierarchy.',
    challenge:
      'Aligning dense web dashboard workflows with simplified mobile companion views without duplicating engineering effort.',
    solution:
      'Created a shared Figma component architecture with responsive layout rules and standardized interaction states.',
    craftNotes:
      'Focused on crisp 1px hairline borders, balanced spacing rhythm, and predictable action placement.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans',
    palette: [
      { name: 'Obsidian Canvas', hex: '#070709' },
      { name: 'Panel Surface', hex: '#141519' },
      { name: 'Saffron Accent', hex: '#F2B705' },
      { name: 'Ink Light', hex: '#F4F4F5' },
    ],
    deliverables: [
      'Web & Application Information Architecture',
      'Figma Design System & Interactive Prototype',
      'Responsive Breakpoint Specifications',
      'Developer Handoff Documentation',
    ],
    metrics: [
      { label: 'Device Parity', value: 'Web + App', context: 'Shared visual & interaction language' },
      { label: 'Design Stack', value: 'Figma / XD', context: 'Component-driven handoff' },
      { label: 'Grid System', value: '12-Col', context: 'Fluid responsive alignment' },
    ],
  },
  {
    id: 'branding-logo-identity',
    index: '08',
    title: 'Logo Design & Brand Identity Systems',
    subtitle: 'Logo development, cultural vector marks, and digital brand collateral',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2022—2025',
    client: 'Multi-Brand Identity Archive',
    location: 'Kathmandu, Nepal',
    role: 'Graphic Designer & Brand Developer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/showcase_brand_identity_1795674272220.jpg',
    imageAlt: 'Brand identity system, logo specimens, and stationery flatlay',
    gallery: [
      {
        src: '/src/assets/images/showcase_brand_identity_1795674272220.jpg',
        alt: 'Brand guidelines monograph, business cards, and stationery',
        caption: '01. Logo typography, color systems, and print guidelines',
      },
      {
        src: '/src/assets/images/project_lakhe_pulukisi_1795673551280.jpg',
        alt: 'Cultural vector illustration and iconography study',
        caption: '02. Custom vector illustration and heritage graphic marks',
      },
    ],
    summary:
      'Developed distinctive logos, brand guidelines, and marketing collateral for technology, hospitality, and retail brands—combining geometric precision with memorable storytelling.',
    challenge:
      'Growing businesses need brand marks that scale effortlessly from tiny mobile app favicons to large outdoor signage and print packaging.',
    solution:
      'Constructed clean vector logotypes in Adobe Illustrator paired with disciplined color palettes, typographic rules, and digital brand asset kits.',
    craftNotes:
      'Tested every mark in monochrome, reversed dark-mode, and embossed print formats before finalizing delivery.',
    typographyPair: 'Bricolage Grotesque · Custom Logotype Geometry',
    palette: [
      { name: 'Matte Slate', hex: '#121216' },
      { name: 'Foil Gold', hex: '#D99B06' },
      { name: 'Cotton Cream', hex: '#F5EFE6' },
      { name: 'Deep Ink', hex: '#070709' },
    ],
    deliverables: [
      'Primary & Secondary Logo Marks',
      'Brand Identity Guidelines Book',
      'Packaging, Stationery & Print Collateral',
      'Digital Brand Asset Kits (SVG / PNG / EPS)',
    ],
    metrics: [
      { label: 'Vector Format', value: 'Scalable', context: 'Favicon to large-format print' },
      { label: 'Core Tool', value: 'Illustrator', context: 'Grid-aligned vector construction' },
      { label: 'Asset Kits', value: 'Complete', context: 'Light, dark & monochrome lockups' },
    ],
  },
  {
    id: 'graphic-tvc-production',
    index: '09',
    title: 'Graphic Design, Digital Signage & TVC Production',
    subtitle: 'Promotional ads, digital signage, social campaigns, and After Effects TV commercials',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2020—2025',
    client: 'Classictech, Innovative Desk & Brand Campaigns',
    location: 'Kathmandu, Nepal',
    role: 'Sr. Graphic Designer & Motion Producer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/9]',
    coverImage: '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
    imageAlt: 'Graphic design and TV commercial production workstation with signage posters',
    gallery: [
      {
        src: '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
        alt: 'TVC motion timeline and framed digital signage posters',
        caption: '01. TVC After Effects timeline, digital signage, and campaign flyers',
      },
      {
        src: '/src/assets/images/showcase_pulukisi_poster_1795674272443.jpg',
        alt: 'Exhibition poster and fine-art print study',
        caption: '02. Large-format print and promotional visual craft',
      },
    ],
    summary:
      'Produced high-impact promotional advertisements, digital signage designs, social media campaign creatives, and broadcast TV commercials (TVCs) for telecom and consumer brands across Nepal.',
    challenge:
      'Delivering cohesive brand messaging across wildly different aspect ratios—from 16:9 broadcast TVCs and vertical retail signage to square social ad carousels.',
    solution:
      'Established modular visual templates in Photoshop, Illustrator, and After Effects so campaign launches maintain identical typographic authority across print, digital, and broadcast.',
    craftNotes:
      'Paced motion graphics and kinetic typography to communicate core offers within the first 3 seconds of playback.',
    typographyPair: 'Bricolage Grotesque · Bold Campaign Display',
    palette: [
      { name: 'Studio Oak', hex: '#141418' },
      { name: 'Broadcast Amber', hex: '#F2B705' },
      { name: 'Signal Red', hex: '#DC2626' },
      { name: 'Paper Ivory', hex: '#F4F4F5' },
    ],
    deliverables: [
      'TV Commercial (TVC) Motion Graphics & Editing',
      'Digital Signage & Retail Screen Layouts',
      'Social Media Ad Campaigns & GIF Animations',
      'Promotional Flyers, Posters & Marketing Assets',
    ],
    metrics: [
      { label: 'Channels', value: 'TVC + Social', context: 'Broadcast, signage & digital ads' },
      { label: 'Motion Suite', value: 'After Effects', context: 'Broadcast & GIF animation pipeline' },
      { label: 'Campaigns', value: '5+ Years', context: 'Agency & in-house telecom production' },
    ],
  },
  {
    id: 'wordpress-web-development',
    index: '10',
    title: 'WordPress, WooCommerce & Responsive Web Dev',
    subtitle: 'Single-page sites, WooCommerce stores, Elementor builds, and custom UI/UX implementation',
    primaryDiscipline: 'Web Solutions',
    disciplines: ['Web Solutions', 'UI/UX'],
    year: '2024—Present',
    client: 'Dibtech Business Solutions & Freelance Clients',
    location: 'Kathmandu, Nepal',
    role: 'UI/UX Designer & WordPress Developer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/9]',
    coverImage: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
    imageAlt: 'Responsive WordPress single-page and e-commerce website across laptop and smartphone',
    gallery: [
      {
        src: '/src/assets/images/showcase_web_mobile_pair_1795674273289.jpg',
        alt: 'Responsive desktop and mobile website layout',
        caption: '01. Responsive single-page and e-commerce layout implementation',
      },
      {
        src: '/src/assets/images/repo_travel_platform_1795674992715.jpg',
        alt: 'Custom WordPress and Elementor booking template',
        caption: '02. Custom Elementor sections and WooCommerce checkout customization',
      },
    ],
    summary:
      'Designed and built responsive WordPress single-page websites and full WooCommerce e-commerce stores using Elementor, customized themes, plugins, and hand-tuned HTML/CSS.',
    challenge:
      'Off-the-shelf WordPress templates often feel generic, ship bloated layouts, and break visual alignment on mobile screens.',
    solution:
      'Crafted bespoke UI/UX layouts in Figma first, then implemented pixel-accurate responsive sections in Elementor and WooCommerce with customized forms and clean CSS overrides.',
    craftNotes:
      'Verified mobile touch targets, image optimization, and typography hierarchy across every breakpoint prior to launch.',
    typographyPair: 'Bricolage Grotesque · Plus Jakarta Sans',
    palette: [
      { name: 'Obsidian Web', hex: '#070709' },
      { name: 'Surface Card', hex: '#121216' },
      { name: 'Action Saffron', hex: '#F2B705' },
      { name: 'Clean Chalk', hex: '#F4F4F5' },
    ],
    deliverables: [
      'WordPress Single-Page Websites',
      'WordPress & WooCommerce E-Commerce Stores',
      'Responsive Elementor & HTML/CSS Implementation',
      'Custom Theme, Plugin & Form Configuration',
    ],
    metrics: [
      { label: 'CMS Stack', value: 'WordPress', context: 'Elementor + WooCommerce customization' },
      { label: 'Breakpoints', value: 'Responsive', context: 'Mobile, tablet & desktop QA' },
      { label: 'Design-to-Code', value: 'Pixel-Exact', context: 'Figma UI/UX implementation' },
    ],
  },
  {
    id: 'eyewears-optical-identity',
    index: '11',
    title: 'Eye Wears — Brand Identity & Logo Mockups',
    subtitle: 'Optical eyewear emblem featuring a Kathmandu skyline mark, brand palette, and real-world mockups',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2025',
    client: 'Eye Wears Optical',
    location: 'Kathmandu, Nepal',
    role: 'Brand Identity & Logo Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_eyewears_cover.jpg',
    imageAlt: 'Eye Wears optical brand identity logo with 15A9F1 and 0C5FA3 palette and clinic mockups',
    gallery: [
      {
        src: '/src/assets/images/behance_eyewears_cover.jpg',
        alt: 'Eye Wears primary logo mark, brand hex codes, and optometrist clipboard mockup',
        caption: '01. Primary emblem, brand color palette (#15A9F1 & #0C5FA3), and clinic uniform application',
      },
      {
        src: '/src/assets/images/behance_eyewears_mod1.webp',
        alt: 'Complete Eye Wears Behance brand presentation including cards, 3D signage, and stationery',
        caption: '02. Full brand presentation: app icons, 3D interior signage, apparel, and textured print cards',
      },
    ],
    summary:
      'Crafted a complete brand identity and logo presentation for Eye Wears Optical, integrating a stylized eye-and-skyline emblem with clean rounded typography and multi-channel clinic, signage, and print stationery mockups.',
    challenge:
      'Optical clinics need an approachable yet trustworthy identity that translates cleanly across lab-coat embroidery, glass clinic walls, business cards, and digital icons.',
    solution:
      'Constructed a balanced dual-tone eye and city-skyline mark anchored in bright optical cyan (#15A9F1) and deep clinical cobalt (#0C5FA3), tested across light, tinted, and dark icon lockups.',
    craftNotes:
      'Verified monochrome sketch-outline legibility, embossed card paper texture, and 3D glass-wall signage depth.',
    typographyPair: 'Rounded Geometric Sans · High-Legibility Optical Wordmark',
    palette: [
      { name: 'Optical Cyan', hex: '#15A9F1' },
      { name: 'Clinical Cobalt', hex: '#0C5FA3' },
      { name: 'Clean White', hex: '#FFFFFF' },
      { name: 'Slate Charcoal', hex: '#2B2F36' },
    ],
    deliverables: [
      'Primary Eye & Skyline Emblem & Wordmark',
      'Light, Green & Dark App Icon Variants',
      'Lab Coat, Uniform & Clipboard Branding',
      '3D Wall Signage & Textured Business Cards',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Full brand identity & mockup gallery' },
      { label: 'Brand Palette', value: '#15A9F1', context: 'Optical cyan & #0C5FA3 clinical cobalt' },
      { label: 'Applications', value: '6+ Mockups', context: 'Apparel, cards, 3D wall & print' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/239521921/Eye-Wears-Optical-Brand-Identity-Logo-Mockups',
    },
  },
  {
    id: 'lovely-travels-identity',
    index: '12',
    title: 'Lovely Travels — Logo, Mockups & Visual Identity',
    subtitle: 'Travel agency emblem combining flight, horizon, and palm iconography with outdoor and office mockups',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2025',
    client: 'Lovely Travels',
    location: 'Kathmandu, Nepal',
    role: 'Brand Identity & Logo Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_lovely_thumb_max_808.jpg',
    imageAlt: 'Lovely Travels outdoor billboard logo mockup and visual identity',
    gallery: [
      {
        src: '/src/assets/images/behance_lovely_thumb_max_808.jpg',
        alt: 'Lovely Travels logo showcased on outdoor sky billboard mockup',
        caption: '01. Outdoor billboard brand showcase',
      },
      {
        src: '/src/assets/images/behance_lovely_cover.jpg',
        alt: 'Full Lovely Travels brand identity board with palette, 3D office wall signage, and stationery pattern',
        caption: '02. Primary lockup, color palette, 3D office wall signage, and pattern assets',
      },
    ],
    summary:
      'Designed the complete logo and visual identity system for Lovely Travels, uniting an ascending aircraft arc, tropical destination emblem, and bold geometric typography across outdoor billboards, 3D office signage, and branded wave stationery.',
    challenge:
      'Travel agency identities need immediate legibility from highway billboard distance while retaining warm holiday personality on interior reception walls and printed itineraries.',
    solution:
      'Paired a crisp midnight-navy logotype ("LOVELY") with wide-tracked amber-gold lettering ("Travels") and a dynamic flight swoop enclosing a sunset island medallion.',
    craftNotes:
      'Built a high-contrast three-color system (midnight navy, warm sun amber, and clean cloud white) tested on 3D extruded signage, step-and-repeat brand patterns, and large-format billboards.',
    typographyPair: 'Bold Geometric Caps · Wide-Tracked Travel Sans',
    palette: [
      { name: 'Midnight Navy', hex: '#18204A' },
      { name: 'Sun Amber', hex: '#F4A913' },
      { name: 'Cloud White', hex: '#F5F6F8' },
      { name: 'Deep Horizon', hex: '#0E1736' },
    ],
    deliverables: [
      'Primary Travel Emblem & Two-Tone Wordmark',
      '3D Interior Reception Wall Signage Mockup',
      'Branded Wave Stationery & Repeat Pattern',
      'Large-Format Outdoor Billboard Presentation',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Full logo, mockups & identity gallery' },
      { label: 'Brand Palette', value: '#18204A', context: 'Midnight navy & #F4A913 sun amber' },
      { label: 'Touchpoints', value: '4+ Formats', context: 'Billboard, 3D wall, pattern & stationery' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/236243105/Lovely-Travels-Logo-Mockups-Visual-Identity',
    },
  },
  {
    id: 'drinks-brand-logo',
    index: '13',
    title: 'Drinks.com.np — Beverage Brand Logo',
    subtitle: 'Custom script wordmark and dual beverage glass emblem variations for an online liquor store',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'Drinks.com.np',
    location: 'Kathmandu, Nepal',
    role: 'Brand Identity & Logo Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_logo_4.jpg',
    imageAlt: 'Drinks.com.np logo featuring red wine glass icon and bold script wordmark',
    gallery: [
      {
        src: '/src/assets/images/behance_logo_4.jpg',
        alt: 'Drinks.com.np primary red wine glass emblem and black script wordmark',
        caption: '01. Primary red wine glass mark paired with custom brush script lettering',
      },
      {
        src: '/src/assets/images/behance_logo_1.jpg',
        alt: 'Drinks.com.np secondary blue cocktail martini glass icon variant',
        caption: '02. Secondary cobalt martini glass lockup for spirits and mixology categories',
      },
    ],
    summary:
      'Designed a versatile logo system for Drinks.com.np—pairing bold hand-crafted script typography with color-coded beverage glass emblems tailored to wine, spirits, and cocktail retail.',
    challenge:
      'E-commerce beverage storefronts need an inviting, festive emblem that remains crisp at small web header sizes while distinguishing wine and cocktail categories.',
    solution:
      'Created an expressive custom script wordmark anchored by clean dual-tone glass silhouettes in crimson wine and vibrant cocktail blue.',
    craftNotes:
      'Balanced stroke contrast in the cursive ascenders and descenders so ".com.np" stays legible on dark and light headers.',
    typographyPair: 'Custom Brush Script · Geometric Sans Subtext',
    palette: [
      { name: 'Vintage Crimson', hex: '#D91C24' },
      { name: 'Cocktail Cobalt', hex: '#1488CC' },
      { name: 'Ink Black', hex: '#111111' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
    deliverables: [
      'Custom Script Wordmark Construction',
      'Wine & Cocktail Icon Lockup Variants',
      'Digital Storefront Header & Favicon Assets',
      'Vector Print & Packaging Master Files',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
      { label: 'Variants', value: '2 Lockups', context: 'Wine crimson & cocktail cobalt editions' },
      { label: 'Format', value: 'Vector SVG', context: 'Crisp scaling across web & bottle labels' },
    ],
    externalLink: {
      label: 'View Full Gallery on Behance',
      href: 'https://www.behance.net/gallery/168537777/Logo-design',
    },
  },
  {
    id: 'bachak-studios-logo',
    index: '14',
    title: 'Bachak Studios — Cultural Media Brand Identity',
    subtitle: 'Whirling storytelling emblem and cultural heritage marks including Kastha',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'Bachak Studios & Kastha',
    location: 'Kathmandu, Nepal',
    role: 'Logo & Visual Identity Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_logo_3.jpg',
    imageAlt: 'Bachak Studios gradient magenta-violet whirling emblem and Unwinding some Stories tagline',
    gallery: [
      {
        src: '/src/assets/images/behance_logo_3.jpg',
        alt: 'Bachak Studios gradient spiral dancer emblem with wordmark and tagline',
        caption: '01. Bachak Studios emblem — dynamic magenta-to-indigo flow representing narrative motion',
      },
      {
        src: '/src/assets/images/behance_logo_5.jpg',
        alt: 'KASTHA Nepali pagoda architectural geometric emblem',
        caption: '02. KASTHA — geometric heritage pagoda mark from the same Nepali brand study',
      },
    ],
    summary:
      'Developed narrative-driven cultural brand marks for Bachak Studios ("Unwinding some Stories") and heritage brand KASTHA, translating Nepali storytelling and architectural geometry into modern scalable emblems.',
    challenge:
      'Storytelling studios and heritage brands require distinct silhouettes that convey motion and cultural roots without looking overly ornamental at mobile sizes.',
    solution:
      'Crafted a fluid magenta-to-violet spiral figure for Bachak Studios alongside a minimal symmetric temple silhouette for KASTHA.',
    craftNotes:
      'Calibrated smooth gradient transitions and generous negative-space breathing room around both top and bottom wordmark lockups.',
    typographyPair: 'Display Script · High-Contrast Serif & Sans Tagline',
    palette: [
      { name: 'Story Magenta', hex: '#D9267B' },
      { name: 'Deep Indigo', hex: '#3B1D6E' },
      { name: 'Heritage Charcoal', hex: '#1E1E24' },
      { name: 'Studio White', hex: '#FFFFFF' },
    ],
    deliverables: [
      'Bachak Studios Primary Emblem & Tagline Lockup',
      'KASTHA Pagoda Heritage Vector Mark',
      'Gradient & Monochrome Brand Variations',
      'Social Avatar & Intro Motion Ready Vectors',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
      { label: 'Brand Marks', value: '2 Studies', context: 'Bachak Studios & KASTHA identity marks' },
      { label: 'Core Tool', value: 'Illustrator', context: 'Precision Bézier curve construction' },
    ],
    externalLink: {
      label: 'View Full Gallery on Behance',
      href: 'https://www.behance.net/gallery/168537777/Logo-design',
    },
  },
  {
    id: 'kisimart-brand-logo',
    index: '15',
    title: 'KisiMart — E-Commerce Marketplace Logo',
    subtitle: 'Friendly retail mascot iconography and commerce brand marks including ShopMatix',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'KisiMart & ShopMatix',
    location: 'Kathmandu, Nepal',
    role: 'Brand Identity & Logo Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_logo_6.jpg',
    imageAlt: 'KisiMart logo with twin slate-grey elephants balancing a shopping cart',
    gallery: [
      {
        src: '/src/assets/images/behance_logo_6.jpg',
        alt: 'KisiMart twin elephants balancing shopping cart emblem and wordmark',
        caption: '01. KisiMart — twin elephant characters carrying a geometric retail cart',
      },
      {
        src: '/src/assets/images/behance_logo_9.jpg',
        alt: 'SHOPMATIX cobalt blue shopping cart logo with retail product icons',
        caption: '02. SHOPMATIX — modular e-commerce cart mark paired with commerce iconography',
      },
    ],
    summary:
      'Designed memorable e-commerce brand identities for KisiMart and ShopMatix—blending playful local character ("Kisi" meaning elephant in Newari) with unmistakable retail shopping-cart geometry.',
    challenge:
      'New online marketplaces compete against generic cart icons; they need immediate memorability and friendly consumer trust.',
    solution:
      'Unified symmetrical twin elephants hoisting a bright coral-accented shopping cart for KisiMart, and engineered an icon-packed cobalt cart mark for ShopMatix.',
    craftNotes:
      'Maintained bold line weights and clean negative space between cart wheels, trunks, and lettering for crisp app-icon rendering.',
    typographyPair: 'Rounded Retail Sans · Bold Geometric Caps',
    palette: [
      { name: 'Elephant Slate', hex: '#4B5563' },
      { name: 'Cart Coral', hex: '#F26B5B' },
      { name: 'Commerce Blue', hex: '#0284C7' },
      { name: 'Clean White', hex: '#FFFFFF' },
    ],
    deliverables: [
      'KisiMart Custom Character Emblem & Wordmark',
      'ShopMatix Modular Retail Cart Logo',
      'Mobile App Icon & Favicon Crops',
      'Full Vector E-Commerce Brand Kit',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
      { label: 'Commerce Marks', value: '2 Brands', context: 'KisiMart & ShopMatix retail identities' },
      { label: 'Scalability', value: '16px–Banner', context: 'Clear from app icons to delivery vans' },
    ],
    externalLink: {
      label: 'View Full Gallery on Behance',
      href: 'https://www.behance.net/gallery/168537777/Logo-design',
    },
  },
  {
    id: 'nibha-clothing-logo',
    index: '16',
    title: 'Nibha Clothing — Fashion Apparel Brand Logo',
    subtitle: 'Minimalist draped silhouette forming a cursive monogram alongside service identity work',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'Nibha Clothing & Rising R. B',
    location: 'Kathmandu, Nepal',
    role: 'Brand Identity & Logo Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_logo_7.jpg',
    imageAlt: 'Nibha Clothing white minimalist draped figure N-monogram logo on deep crimson background',
    gallery: [
      {
        src: '/src/assets/images/behance_logo_7.jpg',
        alt: 'Nibha Clothing crimson and white draped silhouette monogram',
        caption: '01. Nibha Clothing — fluid draped silhouette forming a cursive N monogram on deep crimson',
      },
      {
        src: '/src/assets/images/behance_logo_8.jpg',
        alt: 'Rising R. B Housemaid Service house and broom vector emblem',
        caption: '02. Rising R. B Housemaid Service — crisp geometric home-care emblem from the Behance Logo Design gallery',
      },
    ],
    summary:
      'Crafted an expressive fashion apparel logo for Nibha Clothing alongside clean service-sector branding (Rising R. B Housemaid Service), uniting elegant silhouette economy with bold contrast.',
    challenge:
      'Boutique apparel marks must feel graceful on woven garment neck tags, shopping bags, and deep-colored social banners without losing fine curve detail.',
    solution:
      'Distilled a flowing draped dress silhouette into an effortless single-stroke cursive "N" monogram set against rich crimson (#A30000).',
    craftNotes:
      'Tested embroidered woven-label legibility and paired the flowing monogram with balanced classical serif wordmark tracking.',
    typographyPair: 'Classical Apparel Serif · Flowing Cursive Monogram',
    palette: [
      { name: 'Boutique Crimson', hex: '#A30000' },
      { name: 'Silk White', hex: '#FFFFFF' },
      { name: 'Service Navy', hex: '#1E293B' },
      { name: 'Fresh Lime', hex: '#84CC16' },
    ],
    deliverables: [
      'Nibha Clothing Monogram & Serif Lockup',
      'Garment Hang-Tag & Woven Label Prep',
      'Rising R. B Service Emblem & Color Kit',
      'Print, Packaging & Social Brand Vectors',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
      { label: 'Contrast', value: 'AAA', context: 'Silk white lockup on #A30000 crimson' },
      { label: 'Applications', value: 'Apparel + Web', context: 'Woven tags, bags & social branding' },
    ],
    externalLink: {
      label: 'View Full Gallery on Behance',
      href: 'https://www.behance.net/gallery/168537777/Logo-design',
    },
  },
  {
    id: 'blood-donation-platform-uiux',
    index: '17',
    title: 'Saving Lives with Design — Blood Donation Platform UI/UX',
    subtitle: 'Mobile and web blood bank ecosystem connecting urgent requests with verified local donors',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2025',
    client: 'Blood Bank Platform Study',
    location: 'Kathmandu, Nepal',
    role: 'Lead UI/UX Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_blood_cover.png',
    imageAlt: 'Blood Bank Donate blood, Donate life mobile application UI/UX design',
    gallery: [
      {
        src: '/src/assets/images/behance_blood_cover.png',
        alt: 'Blood Bank identity emblem and mobile login interface',
        caption: '01. Blood Bank heart-and-drop brand mark and +977 Nepal mobile login flow',
      },
      {
        src: '/src/assets/images/showcase_bloodbank_caro_1795685059938.jpg',
        alt: 'Blood Bank donor eligibility and stock screens',
        caption: '02. Multi-screen donor dashboard, blood group filters, and emergency request flow',
      },
    ],
    summary:
      'Designed an accessible blood donation mobile platform ("Blood Bank — Donate blood, Donate life") built for fast emergency blood sourcing, mobile-number authentication, and clear donor scheduling across Nepal.',
    challenge:
      'In urgent medical situations, families struggle with fragmented phone directories and unverified social posts while trying to locate rare blood groups nearby.',
    solution:
      'Streamlined onboarding with +977 mobile verification, paired with high-contrast crimson alerts, real-time blood group availability cards, and one-tap donor outreach.',
    craftNotes:
      'Used pure white surfaces with medical crimson accents (#EF1010) and clear input states so stressed users can complete requests without friction.',
    typographyPair: 'Plus Jakarta Sans · Clean Mobile System Controls',
    palette: [
      { name: 'Vital Crimson', hex: '#EF1010' },
      { name: 'Deep Artery', hex: '#B91C1C' },
      { name: 'Clinical White', hex: '#FFFFFF' },
      { name: 'Slate Ink', hex: '#18181B' },
    ],
    deliverables: [
      'Mobile Onboarding & +977 Verification Flow',
      'Blood Group Inventory & Donor Matching UI',
      'Custom Heart-and-Drop Emblem Design',
      'Interactive Figma Mobile Prototype',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Saving Lives with Design UI/UX case study' },
      { label: 'Core Flow', value: '2 Steps', context: 'Mobile sign-in to live donor lookup' },
      { label: 'Design Tool', value: 'Figma', context: 'End-to-end mobile component kit' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/229559737/Saving-Lives-with-Design-Blood-Donation-Platform-UIUX',
    },
  },
  {
    id: 'connecting-hearts-dating-ui',
    index: '18',
    title: 'Connecting Hearts — Dating App UI/UX Design',
    subtitle: 'Bold personality-first onboarding, custom vector illustrations, and mobile match discovery',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2025',
    client: 'Connecting Hearts Concept',
    location: 'Kathmandu, Nepal',
    role: 'Mobile UI/UX Designer',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_dating_cover.jpg',
    imageAlt: 'Connecting Hearts Dating App onboarding UI mobile screens for Matches and Personality Insights',
    gallery: [
      {
        src: '/src/assets/images/behance_dating_cover.jpg',
        alt: 'Matches and Personality Insights mobile onboarding screens',
        caption: '01. Onboarding carousel highlighting shared interests and personality compatibility',
      },
    ],
    summary:
      'Crafted a fresh, inviting dating application experience centered on authentic personality insights and shared interests rather than superficial swiping.',
    challenge:
      'Generic dating apps overwhelm new users with dense questionnaire walls before demonstrating how meaningful matching works.',
    solution:
      'Designed an airy onboarding sequence featuring custom rose-pink illustrations, concise value copy, clear pagination indicators, and high-contrast magenta primary CTAs.',
    craftNotes:
      'Balanced generous white space with soft blush pink framing (#FFD8EE) and accessible #A8207A action buttons.',
    typographyPair: 'Modern Condensed Display · Clean Mobile Body Sans',
    palette: [
      { name: 'Heart Magenta', hex: '#A8207A' },
      { name: 'Blush Tint', hex: '#FFD8EE' },
      { name: 'Pure Canvas', hex: '#FFFFFF' },
      { name: 'Charcoal Copy', hex: '#27272A' },
    ],
    deliverables: [
      'Onboarding Illustration & Carousel UI',
      'Account Creation & Sign-In Flows',
      'Personality Insights & Interest Cards',
      'iOS Mobile UI Kit in Figma',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Connecting Hearts Dating App UI/UX' },
      { label: 'Focus', value: 'Onboarding', context: '3-screen guided account setup' },
      { label: 'Platform', value: 'iOS UI', context: '48px accessible touch CTAs' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/217114365/Connecting-Hearts-A-Bold-New-Take-on-Dating-App-Design',
    },
  },
  {
    id: 'ngo-website-uiux',
    index: '19',
    title: 'Bringing Joy to Every Child — NGO Website UI/UX',
    subtitle: 'Compassionate web design empowering inclusive care, transparency, and donor engagement',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX', 'Web Solutions'],
    year: '2025',
    client: 'Children & Special Needs NGO',
    location: 'Kathmandu, Nepal',
    role: 'Web UI/UX Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/10]',
    coverImage: '/src/assets/images/behance_ngo_cover.png',
    imageAlt: 'Bringing Joy to Every Child NGO website UI/UX design displayed on laptops',
    gallery: [
      {
        src: '/src/assets/images/behance_ngo_cover.png',
        alt: 'NGO homepage hero and charity projects showcase sections',
        caption: '01. Inclusive care hero banner, mission statement, and Mission Smile 1k project cards',
      },
    ],
    summary:
      'Designed an emotionally resonant yet transparent NGO website ("Bringing Joy to Every Child") highlighting inclusive care programs for children with special needs, past charity milestones, and clear fund allocation.',
    challenge:
      'Non-profit websites often struggle to balance heartfelt storytelling with clear financial transparency and scannable project outcomes.',
    solution:
      'Paired full-bleed documentary photography and warm amber CTAs with structured three-column mission cards and a dedicated "How we spend your donations" accountability band.',
    craftNotes:
      'Anchored trust with deep indigo navy (#1E1B5E) navigation bands and crisp white reading surfaces.',
    typographyPair: 'Plus Jakarta Sans · Editorial Section Eyebrows',
    palette: [
      { name: 'Trust Navy', hex: '#1E1B5E' },
      { name: 'Warm Hope Amber', hex: '#F59E0B' },
      { name: 'Clean Paper', hex: '#FFFFFF' },
      { name: 'Ink Charcoal', hex: '#18181B' },
    ],
    deliverables: [
      'NGO Homepage & Mission Architecture',
      'Charity Impact Card Grid ("Mission Smile")',
      'Donation Transparency & Storytelling Sections',
      'Responsive Desktop & Laptop Mockups',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Bringing Joy to Every Child NGO UI/UX' },
      { label: 'Layout', value: 'Responsive', context: 'Editorial 3-column mission structure' },
      { label: 'Trust Flow', value: 'Transparent', context: 'Dedicated fund breakdown band' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/218430725/Bringing-Joy-to-Every-Child-NGO-Website-UIUX',
    },
  },
  {
    id: 'explore-world-travel-ui',
    index: '20',
    title: 'Explore the World — Travel Website UI/UX',
    subtitle: 'Destination discovery hero paired with multi-category Tours, Hotels, Packages & Rental booking bar',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX', 'Web Solutions'],
    year: '2025',
    client: 'Explore the World Travel Portal',
    location: 'Kathmandu, Nepal',
    role: 'Web UI/UX Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/10]',
    coverImage: '/src/assets/images/behance_travel_cover.jpg',
    imageAlt: 'Explore the World travel website UI/UX laptop mockup with alpine lake hero',
    gallery: [
      {
        src: '/src/assets/images/behance_travel_cover.jpg',
        alt: 'Explore the World homepage hero and unified booking search bar',
        caption: '01. Alpine lake hero banner with Explore the World tag and unified search module',
      },
      {
        src: '/src/assets/images/regenerated_image_1795679427475.png',
        alt: 'Supporting Himalayan tour itinerary and booking layouts',
        caption: '02. Supporting itinerary and package comparison views',
      },
    ],
    summary:
      'Designed the "Explore the World" travel booking web interface—combining inspiring landscape photography ("Unveil the Beauty of the World Every Day") with a crisp horizontal search bar for Tours, Hotels, Packages, and Rentals.',
    challenge:
      'Travel shoppers compare multiple trip formats simultaneously; cluttered above-the-fold search widgets obscure destination imagery and hurt conversion.',
    solution:
      'Layered a clean floating white search bar directly beneath the hero slider with quick category tabs (Tours, Hotels, Packages, Rental) and four clear fields: Location, Check In, Check Out, and Guest.',
    craftNotes:
      'Used bright expedition yellow (#FACC15) pills and carousel indicators to guide eye flow without competing with landscape imagery.',
    typographyPair: 'Bricolage Grotesque · Clean Search Form Sans',
    palette: [
      { name: 'Expedition Yellow', hex: '#FACC15' },
      { name: 'Alpine Slate', hex: '#1E293B' },
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Studio Obsidian', hex: '#09090B' },
    ],
    deliverables: [
      'Travel Portal Hero & Carousel Design',
      'Multi-Tab Search Engine (Tours, Hotels, Packages, Rental)',
      'Destination & Activity Navigation Architecture',
      'High-Fidelity Laptop Presentation & Figma Specs',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Explore the World Travel Website UI/UX' },
      { label: 'Booking Tabs', value: '4 Modes', context: 'Tours, Hotels, Packages & Rental' },
      { label: 'Search Fields', value: '4 Inputs', context: 'Location, dates & guest selector' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/217518065/Explore-the-World-UIUX-Design-for-a-Travel-Website',
    },
  },
  {
    id: 'iptv-ui-design-behance',
    index: '21',
    title: 'IPTV UI Design — Smart TV & Channel Interface',
    subtitle: 'Streamlined television launcher featuring Live TV, VOD categories, and instant channel guide',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2024',
    client: 'IPTV Smart TV Platform',
    location: 'Kathmandu, Nepal',
    role: 'Sr. UI/UX Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/10]',
    coverImage: '/src/assets/images/behance_iptv_cover.jpg',
    imageAlt: 'IPTV Interface smart TV launcher, Movies Drama/Comedy, and Nepali Channel List screens',
    gallery: [
      {
        src: '/src/assets/images/behance_iptv_cover.jpg',
        alt: 'IPTV Smart TV home dashboard, movies library, and live channel directory',
        caption: '01. Smart TV home launcher, VOD Movies rail, and live Nepali TV channel directory',
      },
      {
        src: '/src/assets/images/showcase_rodhiflix_iptv_1795685059507.jpg',
        alt: 'Widescreen IPTV viewing experience',
        caption: '02. Multi-device living room viewing setup',
      },
    ],
    summary:
      'Designed an intuitive Smart TV and Set-Top Box IPTV interface ("Streamlined IPTV: Seamless Navigation, Ultimate Viewing Experience") integrating Live TV, YouTube, Netflix, Home Player, Support, and categorized Movies & Nepali broadcast channels.',
    challenge:
      'TV remote D-pad navigation quickly becomes exhausting when live channels, streaming apps, and account status details are scattered across deep menus.',
    solution:
      'Organized the launcher around a compact left icon rail, large high-contrast app tiles, featured promo space, and an always-visible diagnostics bar showing MAC ID, Build, Version, IP, and Active Status.',
    craftNotes:
      'Anchored the brand in deep emerald green (#028A48) and forest black (#033D22) with clear color-coded app tiles and legible 10-foot channel numbering.',
    typographyPair: 'Clean Display Sans · Tabular Channel Numbers',
    palette: [
      { name: 'Broadcast Emerald', hex: '#028A48' },
      { name: 'Deep Screen Green', hex: '#033D22' },
      { name: 'Action Amber', hex: '#F59E0B' },
      { name: 'Crisp White', hex: '#FFFFFF' },
    ],
    deliverables: [
      'Smart TV Home Launcher & Icon Rail',
      'Live Channel Directory (HD, News, Nepali, Movies, Sports)',
      'VOD Movies Grid (Drama & Comedy)',
      'Subscription Expiry & Device Diagnostics Bar',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'IPTV UI Design showcase' },
      { label: 'Target Screen', value: '10-Foot TV', context: 'Remote D-pad & quick channel jump' },
      { label: 'Categories', value: '9+ Feeds', context: 'Live TV, OTT apps, Movies & EPG' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/203602459/IPTV-UI-Design',
    },
  },
  {
    id: 'live-tv-streaming-uiux',
    index: '22',
    title: 'Live TV Streaming — Mobile App UI/UX Design',
    subtitle: 'Complete smartphone streaming experience from onboarding and auth to TV Guide and favorites',
    primaryDiscipline: 'UI/UX',
    disciplines: ['UI/UX'],
    year: '2024',
    client: 'Live TV Mobile Streaming App',
    location: 'Kathmandu, Nepal',
    role: 'Mobile UI/UX Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/10]',
    coverImage: '/src/assets/images/behance_livetv_cover.jpg',
    imageAlt: 'Live TV Streaming mobile app UI screens showing authentication, live broadcast player, TV guide, and favorites',
    gallery: [
      {
        src: '/src/assets/images/behance_livetv_cover.jpg',
        alt: 'Complete Live TV Streaming mobile screens layout',
        caption: '01. Auth flows (Login, Sign Up, Password Reset), user profile, live TV player, and Favorite Channels',
      },
    ],
    summary:
      'Designed a complete mobile Live TV Streaming application covering account onboarding (Login, Sign Up with OTP/social login, Create New Password), user profile settings, Favorite Channels management, and an interactive TV Guide with live Nepali broadcast channels.',
    challenge:
      'Mobile TV apps often fail viewers on the move with cramped channel pickers and confusing account switching.',
    solution:
      'Structured clean rounded pill inputs, quick category chips (ALL, HD, NEPALI, NEWS, SPORTS, INTERNATIONAL) right below the live player, and one-tap Favorite Channels cards.',
    craftNotes:
      'Maintained strong emerald-on-forest dark mode contrast with bright green interactive states (#16A34A) and warm gold accents.',
    typographyPair: 'Clean Mobile Sans · High-Legibility Channel Labels',
    palette: [
      { name: 'Streaming Emerald', hex: '#028A48' },
      { name: 'Forest Surface', hex: '#044D29' },
      { name: 'Signal Green', hex: '#16A34A' },
      { name: 'Highlight Gold', hex: '#FACC15' },
    ],
    deliverables: [
      'Login, Sign-Up & Password Recovery Screens',
      'Live Video Player + Category Filter Chips & TV Guide',
      'Favorite Channels & Broadcast Logo Grid',
      'User Profile & Account Settings Flows',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Live TV Streaming UI/UX Design' },
      { label: 'Auth Options', value: 'Phone + SSO', context: 'Apple, Google & +977 mobile sign-up' },
      { label: 'Channel Filters', value: '6+ Genres', context: 'HD, Nepali, News, Sports & EPG' },
    ],
    externalLink: {
      label: 'View Full Project on Behance',
      href: 'https://www.behance.net/gallery/202899621/Live-TV-Streaming-UIUX-Design',
    },
  },
  {
    id: 'restaurant-social-media-posts',
    index: '23',
    title: 'Electric Pagoda — Restaurant Social Media Post Design',
    subtitle: 'Multi-creative hospitality social campaign covering dining, lunch offers, cocktail hours, garden chill, and live music',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'Electric Pagoda Bar & Cafe',
    location: 'Saatghumti, Thamel, Kathmandu',
    role: 'Graphic Designer & Social Creative Lead',
    gridLayout: 'square',
    aspectClass: 'aspect-[4/3]',
    coverImage: '/src/assets/images/behance_restaurant_cover.jpg',
    imageAlt: 'Electric Pagoda Bar & Cafe restaurant social media post campaign collection',
    gallery: [
      {
        src: '/src/assets/images/behance_restaurant_cover.jpg',
        alt: 'Electric Pagoda Bar & Cafe social media campaign flatlay overview',
        caption: '01. Complete campaign overview — Electric Pagoda Bar & Cafe, Thamel',
      },
      {
        src: '/src/assets/images/behance_restaurant_1.jpg',
        alt: 'Good food Good mood signature menu & cocktail social media post',
        caption: '02. "Good food, Good mood" — signature food & cocktail menu creative',
      },
      {
        src: '/src/assets/images/behance_restaurant_2.jpg',
        alt: 'Lunch hour 15% discount culinary social media creative',
        caption: '03. "Lunch hour" — 15% off March afternoon dining promotion',
      },
      {
        src: '/src/assets/images/behance_restaurant_3.jpg',
        alt: 'Happy hour 2:00pm to 6:00pm on cocktails orange splash promo post',
        caption: '04. "Happy hour on cocktails" — 2:00pm–6:00pm citrus splash campaign',
      },
      {
        src: '/src/assets/images/behance_restaurant_4.jpg',
        alt: 'Keep Calm Stay Chill hexagonal outdoor garden seating creative',
        caption: '05. "KEEP CALM STAY CHILL" — hexagonal garden ambiance showcase',
      },
      {
        src: '/src/assets/images/behance_restaurant_5.jpg',
        alt: 'Good Vibes Good Music live acoustic nights Wednesday and Friday post',
        caption: '06. "Good Vibes Good Music" — Wednesday & Friday live music lineup',
      },
    ],
    summary:
      'Designed an ongoing multi-format social media post series for Electric Pagoda Bar & Cafe in Thamel, Kathmandu—tailoring distinct mood boards for signature dining, weekday lunch deals, afternoon cocktail happy hours, open-air garden seating, and live acoustic nights.',
    challenge:
      'Hospitality venues juggle multiple weekly offerings (food, drinks, ambiance, live bands); repeating one rigid template makes social feeds feel monotonous, while inconsistent layouts weaken brand recognition.',
    solution:
      'Unified every post with Electric Pagoda’s lotus emblem, Thamel contact footer, and crisp geometric photo framing (rounded stacks, tilted frames, hexagons, and diamond grids) while shifting accent palettes by occasion.',
    craftNotes:
      'Tuned high-contrast typography and appetizing food/cocktail framing at 1:1 social aspect ratios so promotional times and offers remain legible on mobile feeds.',
    typographyPair: 'Hand-Brushed Script Headlines · Clean Geometric Promo Sans',
    palette: [
      { name: 'Pagoda Crimson', hex: '#C41E3A' },
      { name: 'Cocktail Amber', hex: '#F5821F' },
      { name: 'Live Stage Plum', hex: '#4B2C5E' },
      { name: 'Night Charcoal', hex: '#141416' },
    ],
    deliverables: [
      'Signature Menu & Order-Now Social Creatives',
      'Lunch Hour & Happy Hour Promotional Posts',
      'Garden Ambiance & Live Music Event Flyers',
      'Cohesive Brand Logo & Contact Footer Grid',
    ],
    metrics: [
      { label: 'Presentation', value: 'Behance', context: 'Restaurant social media post gallery' },
      { label: 'Creatives', value: '5+ Posts', context: 'Food, lunch, cocktails, chill & live music' },
      { label: 'Format', value: '1:1 Square', context: 'Instagram & Facebook feed optimized' },
    ],
    externalLink: {
      label: 'View Full Gallery on Behance',
      href: 'https://www.behance.net/gallery/166218011/Restaurant-social-media-post-design',
    },
  },
  {
    id: 'promotional-campaign',
    index: '24',
    title: 'Promotional Campaign',
    subtitle: 'Cross-brand advertising banners and social campaigns for Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
    primaryDiscipline: 'Graphic Design',
    disciplines: ['Graphic Design'],
    year: '2023',
    client: 'Cornitos & Coolberg · Skinella · Admandu · Mogu Mogu',
    location: 'Kathmandu, Nepal',
    role: 'Promotional & Advertising Graphic Designer',
    gridLayout: 'wide',
    aspectClass: 'aspect-[16/10]',
    coverImage: '/src/assets/images/behance_cornitos_4.jpg',
    imageAlt: 'Promotional Campaign creatives featuring Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
    gallery: [
      {
        src: '/src/assets/images/behance_cornitos_4.jpg',
        alt: 'Healthy Snack with Healthy Drink Cornitos and Coolberg cross-promotion banner',
        caption: '01. Cornitos & Coolberg — "Healthy Snack with Healthy Drink" retail banner',
      },
      {
        src: '/src/assets/images/behance_cornitos_2.jpg',
        alt: 'Exploring The Flavours of Mexico wide Cornitos product lineup banner',
        caption: '02. Cornitos — "Exploring The Flavours of Mexico" range banner',
      },
      {
        src: '/src/assets/images/behance_cornitos_3.jpg',
        alt: 'Combo Offer 1 featuring Coolberg 6-pack, Cornitos Nacho Crisps, and free opener',
        caption: '03. Cornitos & Coolberg — Combo Offer 1 (Rs. 1,050 bundle)',
      },
      {
        src: '/src/assets/images/behance_cornitos_5.jpg',
        alt: 'Combo Offer 3 family pack bundle with free Coolberg T-shirt and opener',
        caption: '04. Cornitos & Coolberg — Combo Offer 3 family pack & merch bundle',
      },
      {
        src: '/src/assets/images/behance_cornitos_1.jpg',
        alt: 'Price Down up to 25% off Cornitos Pop n Crunch super seeds and party mix',
        caption: '05. Cornitos Pop n Crunch — "PRICE DOWN! upto 25%" discount post',
      },
      {
        src: '/src/assets/images/behance_skinella_1.jpg',
        alt: 'Skinella Feed Your Skin wide e-commerce hero banner with fresh superfruits',
        caption: '06. Skinella — "Feed Your Skin" product & superfruit hero banner',
      },
      {
        src: '/src/assets/images/behance_bikesale_1.jpg',
        alt: 'Need a Bike? Admandu motorcycle classifieds social media creative',
        caption: '07. Admandu — "Need a Bike?" two-wheeler classifieds promo post',
      },
      {
        src: '/src/assets/images/behance_bikesale_2.jpg',
        alt: 'Need a car? Admandu automotive classifieds social media creative',
        caption: '08. Admandu — "Need a car?" companion four-wheeler promo post',
      },
      {
        src: '/src/assets/images/behance_mogumogu_1.jpg',
        alt: 'Mogu Mogu You Gotta Chew 11-flavour wide product banner with water splashes',
        caption: '09. Mogu Mogu — 11-flavour retail lineup product banner',
      },
    ],
    summary:
      'Designed an integrated multi-brand promotional campaign spanning FMCG food & beverage bundles (Cornitos & Coolberg), skincare e-commerce banners (Skinella), automotive classified social ads (Admandu), and an 11-flavour beverage showcase (Mogu Mogu).',
    challenge:
      'Commercial retail campaigns across diverse sectors require adapting packaging cutouts, pricing hierarchy, and brand tone cleanly across wide web banners and square social feeds.',
    solution:
      'Engineered cohesive product compositing, crisp drop shadows, high-contrast offer badges, and color-blocked focal compositions tailored to each campaign’s conversion goal.',
    craftNotes:
      'Combined custom retouching, specular lighting, and bold promotional typography so product labels and callouts remain immediately legible across mobile and desktop displays.',
    typographyPair: 'Bold Display Headlines · Clean Condensed Promo Sans',
    palette: [
      { name: 'Promo Saffron', hex: '#FACC15' },
      { name: 'Cornitos Plum', hex: '#5A1E3D' },
      { name: 'Skinella Sky', hex: '#00A8F3' },
      { name: 'Offer Crimson', hex: '#E11D48' },
    ],
    deliverables: [
      'Cornitos & Coolberg Co-Branded Banners & Combo Offers',
      'Skinella "Feed Your Skin" E-Commerce Hero Banner',
      'Admandu Bike & Car Sale Social Media Ads',
      'Mogu Mogu 11-Flavour Retail Lineup Banner',
    ],
    metrics: [
      { label: 'Brands', value: '4 Campaigns', context: 'Cornitos & Coolberg, Skinella, Admandu, Mogu Mogu' },
      { label: 'Creatives', value: '9 Assets', context: 'Wide web banners + 1:1 social promo posts' },
      { label: 'Production', value: 'Photoshop', context: 'Compositing, retouching & typography' },
    ],
    externalLink: {
      label: 'View Campaign Gallery on Behance',
      href: 'https://www.behance.net/gallery/166217441/CORNITOS-COOLBERG-Promotional-Campaign',
    },
  },
];

export const SERVICES_LIST = [
  {
    index: '01',
    title: 'UI/UX Design',
    summary:
      'User flows, wireframes, high-fidelity mockups, and interactive prototypes built in Figma and Adobe XD.',
    capabilities: [
      'User Flows & Information Architecture',
      'Wireframing & Interactive Prototyping',
      'High-Fidelity Figma & Adobe XD Systems',
      'Developer-Ready Handoff Specs',
    ],
    discipline: 'UI/UX' as Discipline,
  },
  {
    index: '02',
    title: 'Mobile App Design & POS Systems',
    summary:
      'Android and cross-platform app interfaces — including complete POS systems — designed for real day-to-day use.',
    capabilities: [
      'Android & Cross-Platform App UI',
      'Complete Retail & Barber POS Workflows',
      'Navigation Revamps & Consistency Audits',
      'Ergonomic Touch-First Interfaces',
    ],
    discipline: 'UI/UX' as Discipline,
  },
  {
    index: '03',
    title: 'Web Design & WordPress Development',
    summary:
      'Responsive, on-brand layouts built and published with WordPress, Elementor, and WooCommerce, with customized themes, plugins, and clean front-end handoff.',
    capabilities: [
      'Responsive Multi-Screen Web Design',
      'WordPress + Elementor & WooCommerce',
      'Custom Themes, Plugins & Forms',
      'HTML / CSS & Modern Front-End Polish',
    ],
    discipline: 'Web Solutions' as Discipline,
  },
  {
    index: '04',
    title: 'Graphic Design & Motion Graphics',
    summary:
      'Flyers, posters, product packaging, social media content, GIF animations, video editing, and After Effects motion graphics for TVC and media ads.',
    capabilities: [
      'Posters, Flyers & Product Packaging',
      'Social Media & Campaign Visuals',
      'After Effects Motion Graphics & GIFs',
      'TVC & Media Ad Video Editing',
    ],
    discipline: 'Graphic Design' as Discipline,
  },
];

export const EXPERIENCE_TIMELINE: ResumeEntry[] = [
  {
    year: 'March 2025 — Present',
    title: 'UI/UX & Graphic Designer',
    org: 'Dibtech Business Solutions',
    desc: 'Design responsive web and mobile interfaces in Figma, including a complete Android POS system and a Barber POS application. Revamped an existing POS product for better navigation and UI consistency, and build WordPress sites with Elementor and WooCommerce.',
  },
  {
    year: 'March 2024 — January 2025',
    title: 'UI/UX Designer',
    org: '360 IT Hub Pvt. Ltd',
    desc: 'Designed and prototyped interfaces for new product features using Figma and Adobe XD, and worked closely with app and front-end developers to keep implementation consistent and pixel-perfect.',
  },
  {
    year: 'March 2022 — March 2024',
    title: 'Sr. Graphic Designer',
    org: 'Classictech Pvt. Ltd',
    desc: 'Conceptualized GIF animations, videos, and social channels for product brands, delivered motion graphics and TVC ads for media, and produced UI/UX design for IPTV and mobile apps.',
  },
  {
    year: 'August 2020 — July 2022',
    title: 'Graphic Designer & Digital Marketing',
    org: 'Innovative Desk Nepal Pvt. Ltd',
    desc: 'Created social media profile graphics for target marketing, prepared and revised illustrations with clients, and planned social media campaigns from content ideas through budgeting.',
  },
];

export const EDUCATION_TIMELINE: ResumeEntry[] = [
  {
    year: '2023 — 2025',
    title: 'Master of Computer Science',
    org: 'Lincoln International College',
    desc: "Master's degree in computer science, deepening the technical foundation behind my design work.",
  },
  {
    year: '2017 — 2020',
    title: 'Bachelor Sc. (Hons) Computing',
    org: 'IIMS College, Putalisadak',
    desc: 'Honours degree in computing covering programming, databases, and web fundamentals.',
  },
  {
    year: '2014 — 2016',
    title: 'Intermediate Degree',
    org: 'Everest International College, Soaltee Mode',
    desc: 'Studied computer science in the field of management.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  { name: 'Figma', pct: 95 },
  { name: 'UI/UX Design', pct: 90 },
  { name: 'Photoshop', pct: 90 },
  { name: 'Adobe XD', pct: 85 },
  { name: 'Illustrator', pct: 85 },
  { name: 'WordPress & Elementor', pct: 85 },
  { name: 'After Effects', pct: 80 },
  { name: 'HTML / CSS', pct: 75 },
];

export const STUDIO_METRICS = [
  { value: '5+ Years', label: 'Design Experience' },
  { value: '4', label: 'Companies Worked' },
  { value: '6', label: 'Design Services' },
  { value: '5', label: 'Trainings & Certificates' },
];
