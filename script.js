(function () {
  'use strict';

  var PROFILE_EMAIL = 'ragimmaskey@gmail.com';

  var BG_CLASS_MAP = {
    '': 'bg-media-default',
    'bg-[#121216]': 'bg-media-default',
    'bg-[#09090B]': 'bg-media-dark',
    'bg-[#09090B] p-2': 'bg-media-dark-p2',
    'bg-[#121216] p-2': 'bg-media-slate-p2',
    'bg-white': 'bg-media-white',
    'bg-white p-2': 'bg-media-white-p2',
    'bg-white p-3': 'bg-media-white-p3',
    'bg-white p-4': 'bg-media-white-p4',
    'bg-[#A30000] p-4': 'bg-media-crimson-p4',
    'bg-[#161616] p-2': 'bg-media-charcoal-p2',
    'bg-[#F5821F] p-2': 'bg-media-orange-p2',
    'bg-[#141414] p-2': 'bg-media-garden-p2',
    'bg-[#4B2C5E] p-2': 'bg-media-plum-p2'
  };

  function resolveBgClass(rawClass) {
    return BG_CLASS_MAP[rawClass || ''] || 'bg-media-default';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     Showcase Data
     ======================================================================== */

  var UIUX_ITEMS = [
    {
      id: 'frame-blood-donation-uiux',
      index: '01',
      title: 'Saving Lives with Design — Blood Donation Platform UI/UX',
      description:
        'Mobile and web blood bank UI streamlining donor onboarding, urgent blood-type requests, and rapid life-saving coordination.',
      discipline: 'UI/UX',
      format: 'Mobile App & Platform UI · Figma',
      image: 'assets/images/optimized/blood-donation-platform-ui-ux-design.webp',
      imageAlt: 'Blood Bank Donate blood, Donate life mobile platform UI/UX design',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-3',
      linkedCaseStudyId: 'blood-donation-platform-uiux',
      externalUrl:
        'https://www.behance.net/gallery/229559737/Saving-Lives-with-Design-Blood-Donation-Platform-UIUX'
    },
    {
      id: 'frame-dating-app-uiux',
      index: '02',
      title: 'Connecting Hearts — Dating App UI/UX Design',
      description:
        'Expressive mobile onboarding and personality-driven match discovery designed with warm rose-magenta hierarchy.',
      discipline: 'UI/UX',
      format: 'Mobile App UI/UX · Onboarding & Flows',
      image: 'assets/images/optimized/connecting-hearts-dating-app-ui-ux-design.webp',
      imageAlt: 'Connecting Hearts Dating App onboarding UI mobile screens',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-3',
      linkedCaseStudyId: 'connecting-hearts-dating-ui',
      externalUrl:
        'https://www.behance.net/gallery/217114365/Connecting-Hearts-A-Bold-New-Take-on-Dating-App-Design'
    },
    {
      id: 'frame-ngo-website-uiux',
      index: '03',
      title: 'Bringing Joy to Every Child — NGO Website UI/UX',
      description:
        'Compassionate web experience for children with special needs, pairing mission storytelling with clear charity project cards.',
      discipline: 'UI/UX',
      format: 'NGO Web UI/UX · Responsive Desktop',
      image: 'assets/images/optimized/bringing-joy-ngo-website-ui-ux-design.webp',
      imageAlt: 'Bringing Joy to Every Child NGO website UI/UX design on laptops',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-2',
      linkedCaseStudyId: 'ngo-website-uiux',
      externalUrl:
        'https://www.behance.net/gallery/218430725/Bringing-Joy-to-Every-Child-NGO-Website-UIUX'
    },
    {
      id: 'frame-travel-website-uiux',
      index: '04',
      title: 'Explore the World — Travel Website UI/UX',
      description:
        'Editorial travel booking web interface uniting scenic destination discovery with a multi-tab tours, hotels, and package search engine.',
      discipline: 'UI/UX',
      format: 'Travel Web UI/UX · Booking Engine',
      image: 'assets/images/optimized/explore-the-world-travel-website-ui-ux.webp',
      imageAlt: 'Explore the World travel website UI/UX design displayed on laptop',
      linkedCaseStudyId: 'explore-world-travel-ui',
      externalUrl:
        'https://www.behance.net/gallery/217518065/Explore-the-World-UIUX-Design-for-a-Travel-Website'
    },
    {
      id: 'frame-iptv-ui-design',
      index: '05',
      title: 'IPTV UI Design — Smart TV & Channel Interface',
      description:
        '10-foot living room launcher and live channel guide engineered for rapid D-pad navigation, VOD browsing, and instant playback.',
      discipline: 'UI/UX',
      format: 'Smart TV & IPTV Interface · 10-Foot UI',
      image: 'assets/images/optimized/iptv-smart-tv-interface-ui-design.webp',
      imageAlt: 'IPTV UI Design smart television launcher, movies catalog, and channel list screens',
      linkedCaseStudyId: 'iptv-ui-design-behance',
      externalUrl: 'https://www.behance.net/gallery/203602459/IPTV-UI-Design'
    },
    {
      id: 'frame-live-tv-streaming',
      index: '06',
      title: 'Live TV Streaming — Mobile App UI/UX Design',
      description:
        'End-to-end mobile live television streaming app featuring onboarding, favorite channels, TV guide schedules, and Nepali broadcast feeds.',
      discipline: 'UI/UX',
      format: 'Mobile Streaming App · iOS & Android UI',
      image: 'assets/images/optimized/live-tv-streaming-mobile-app-ui-ux.webp',
      imageAlt: 'Live TV Streaming mobile application screens showing login, TV guide, and favorite channels',
      linkedCaseStudyId: 'live-tv-streaming-uiux',
      externalUrl:
        'https://www.behance.net/gallery/202899621/Live-TV-Streaming-UIUX-Design'
    },
    {
      id: 'frame-cocacola-nepal',
      index: '07',
      title: 'Coca-Cola Nepal — Microsite & Mobile UX',
      description:
        'Consumer loyalty microsite, QR bottle-scan promotions, and Kathmandu store locator flows designed with bold campaign visual hierarchy.',
      discipline: 'UI/UX',
      format: 'Microsite UI/UX · Campaign Visuals',
      image: 'assets/images/optimized/coca-cola-nepal-microsite-mobile-ui-ux.webp',
      imageAlt: 'Coca-Cola Nepal mobile app and microsite screens',
      linkedCaseStudyId: 'cocacola-nepal-mobile'
    }
  ];

  var BRANDING_ITEMS = [
    {
      id: 'brand-eyewears-optical',
      index: '01',
      title: 'Eye Wears — Brand Identity & Logo Mockups',
      description: 'Optical eyewear brand identity, emblem construction, and clinic mockups',
      discipline: 'Branding & Logo Design',
      format: 'Brand Identity · Logo Mockups',
      image: 'assets/images/optimized/eye-wears-optical-brand-identity-logo-mockups.webp',
      imageAlt:
        'Eye Wears optical brand identity logo, color codes 15A9F1 and 0C5FA3, and clinic mockups',
      linkedCaseStudyId: 'eyewears-optical-identity',
      externalUrl:
        'https://www.behance.net/gallery/239521921/Eye-Wears-Optical-Brand-Identity-Logo-Mockups'
    },
    {
      id: 'brand-lovely-travels',
      index: '02',
      title: 'Lovely Travels — Logo, Mockups & Visual Identity',
      description:
        'Aviation and travel brand identity with 3D office wall signage, wave pattern, and billboard mockups',
      discipline: 'Branding & Logo Design',
      format: 'Visual Identity · Logo & Mockups',
      image: 'assets/images/optimized/lovely-travels-billboard-logo-mockup.webp',
      imageAlt: 'Lovely Travels outdoor billboard logo mockup and visual identity',
      linkedCaseStudyId: 'lovely-travels-identity',
      externalUrl:
        'https://www.behance.net/gallery/236243105/Lovely-Travels-Logo-Mockups-Visual-Identity'
    },
    {
      id: 'brand-drinks-logo',
      index: '03',
      title: 'Drinks.com.np — Beverage Brand Logo',
      description:
        'Custom brush script wordmark paired with red wine and cobalt cocktail glass emblems',
      discipline: 'Branding & Logo Design',
      format: 'Logo Design · Script & Emblem',
      image: 'assets/images/optimized/drinks-com-np-wine-emblem-logo-design.webp',
      imageAlt: 'Drinks.com.np red wine glass emblem and custom script logo',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-4',
      linkedCaseStudyId: 'drinks-brand-logo',
      externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design'
    },
    {
      id: 'brand-bachak-studios',
      index: '04',
      title: 'Bachak Studios — Cultural Media Brand Identity',
      description:
        'Whirling magenta-to-indigo storytelling emblem ("Unwinding some Stories") and Kastha heritage mark',
      discipline: 'Branding & Logo Design',
      format: 'Logo Design · Cultural Emblem',
      image: 'assets/images/optimized/bachak-studios-cultural-media-logo-design.webp',
      imageAlt: 'Bachak Studios gradient spiral dancer emblem and wordmark',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-4',
      linkedCaseStudyId: 'bachak-studios-logo',
      externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design'
    },
    {
      id: 'brand-kisimart-logo',
      index: '05',
      title: 'KisiMart — E-Commerce Marketplace Logo',
      description:
        'Symmetrical twin-elephant retail mascot carrying a shopping cart for local e-commerce',
      discipline: 'Branding & Logo Design',
      format: 'Logo Design · Retail Mascot',
      image: 'assets/images/optimized/kisimart-ecommerce-marketplace-logo-design.webp',
      imageAlt: 'KisiMart twin slate elephants balancing a shopping cart logo',
      imageFit: 'contain',
      imageBgClass: 'bg-white p-4',
      linkedCaseStudyId: 'kisimart-brand-logo',
      externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design'
    },
    {
      id: 'brand-nibha-clothing',
      index: '06',
      title: 'Nibha Clothing — Fashion Apparel Brand Logo',
      description:
        'Minimalist draped silhouette forming a cursive N monogram on deep crimson',
      discipline: 'Branding & Logo Design',
      format: 'Logo Design · Fashion Monogram',
      image: 'assets/images/optimized/nibha-clothing-fashion-monogram-logo-design.webp',
      imageAlt:
        'Nibha Clothing white minimalist draped figure N-monogram on crimson background',
      imageFit: 'contain',
      imageBgClass: 'bg-[#A30000] p-4',
      linkedCaseStudyId: 'nibha-clothing-logo',
      externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design'
    }
  ];

  var GRAPHIC_ITEMS = [
    {
      id: 'restaurant-social-media-posts',
      index: '01',
      title: 'Electric Pagoda — Restaurant Social Media Post Design',
      description:
        'Multi-creative hospitality social campaign covering signature menus, lunch deals, cocktails, garden ambiance, and live music',
      discipline: 'Graphic Design',
      format: 'Social Media Posts · 6 Creatives',
      image: 'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp',
      imageAlt:
        'Electric Pagoda Bar & Cafe restaurant social media post campaign collection',
      imageFit: 'contain',
      imageBgClass: 'bg-[#09090B]',
      gallery: [
        {
          src: 'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp',
          alt: 'Electric Pagoda Bar & Cafe social media campaign flatlay overview',
          caption: 'Campaign Overview — Electric Pagoda Bar & Cafe',
          imageFit: 'cover',
          imageBgClass: 'bg-white'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-good-food-menu-social-post.webp',
          alt: 'Good food Good mood signature menu & cocktail social media post',
          caption: 'Good Food, Good Mood — Food & Cocktail Promo',
          imageFit: 'contain',
          imageBgClass: 'bg-white p-2'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-lunch-hour-offer-social-post.webp',
          alt: 'Lunch hour 15% discount culinary social media creative',
          caption: 'Lunch Hour — 15% Discount Dining Creative',
          imageFit: 'contain',
          imageBgClass: 'bg-[#161616] p-2'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-cocktail-happy-hour-social-post.webp',
          alt: 'Happy hour 2:00pm to 6:00pm on cocktails orange splash promo post',
          caption: 'Happy Hour on Cocktails — 2:00pm–6:00pm',
          imageFit: 'contain',
          imageBgClass: 'bg-[#F5821F] p-2'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-garden-ambiance-social-post.webp',
          alt: 'Keep Calm Stay Chill hexagonal outdoor garden seating creative',
          caption: 'Keep Calm Stay Chill — Garden Ambiance',
          imageFit: 'contain',
          imageBgClass: 'bg-[#141414] p-2'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-live-music-nights-social-post.webp',
          alt: 'Good Vibes Good Music live acoustic nights Wednesday and Friday post',
          caption: 'Good Vibes Good Music — Live Music Nights',
          imageFit: 'contain',
          imageBgClass: 'bg-[#4B2C5E] p-2'
        }
      ],
      linkedCaseStudyId: 'restaurant-social-media-posts',
      externalUrl:
        'https://www.behance.net/gallery/166218011/Restaurant-social-media-post-design'
    },
    {
      id: 'digital-signage',
      index: '02',
      title: 'Digital signage designs',
      description: 'Large-format display visuals and retail screen graphics',
      discipline: 'Graphic Design',
      format: 'Digital Signage · Retail Displays',
      image: 'assets/images/optimized/digital-signage-and-tvc-motion-production.webp',
      imageAlt: 'Digital signage display visuals and studio posters',
      linkedCaseStudyId: 'graphic-tvc-production'
    },
    {
      id: 'promotional-campaign',
      index: '03',
      title: 'Promotional Campaign',
      description:
        'Multi-brand advertising banners & social promos for Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
      discipline: 'Graphic Design',
      format: 'Promotional Campaign · 9 Creatives',
      image: 'assets/images/optimized/cornitos-coolberg-healthy-snack-drink-banner.webp',
      imageAlt:
        'Promotional Campaign creatives featuring Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
      imageFit: 'cover',
      imageBgClass: 'bg-[#121216]',
      gallery: [
        {
          src: 'assets/images/optimized/cornitos-coolberg-healthy-snack-drink-banner.webp',
          alt: 'Healthy Snack with Healthy Drink Cornitos and Coolberg banner',
          caption: 'Cornitos & Coolberg — Healthy Snack with Healthy Drink Banner',
          imageFit: 'cover',
          imageBgClass: 'bg-[#121216]'
        },
        {
          src: 'assets/images/optimized/cornitos-flavours-of-mexico-wide-banner.webp',
          alt: 'Exploring The Flavours of Mexico wide Cornitos banner',
          caption: 'Cornitos — Exploring The Flavours of Mexico Banner',
          imageFit: 'contain',
          imageBgClass: 'bg-[#09090B] p-2'
        },
        {
          src: 'assets/images/optimized/cornitos-coolberg-combo-offer-1-banner.webp',
          alt: 'Combo Offer 1 featuring Coolberg 6-pack and Cornitos',
          caption: 'Cornitos & Coolberg — Combo Offer 1 (Rs. 1,050)',
          imageFit: 'contain',
          imageBgClass: 'bg-[#121216] p-2'
        },
        {
          src: 'assets/images/optimized/cornitos-coolberg-combo-offer-3-banner.webp',
          alt: 'Combo Offer 3 family pack bundle with Coolberg merch',
          caption: 'Cornitos & Coolberg — Combo Offer 3 Family Pack',
          imageFit: 'contain',
          imageBgClass: 'bg-[#121216] p-2'
        },
        {
          src: 'assets/images/optimized/cornitos-pop-n-crunch-discount-promo.webp',
          alt: 'Price Down up to 25% off Cornitos Pop n Crunch promo',
          caption: 'Cornitos Pop n Crunch — Price Down! Up to 25% Off',
          imageFit: 'contain',
          imageBgClass: 'bg-white p-2'
        },
        {
          src: 'assets/images/optimized/skinella-feed-your-skin-product-banner.webp',
          alt: 'Skinella Feed Your Skin product banner with Mixed Grapes face wash, Kiwi scrub, and Pomegranate toner',
          caption: 'Skinella — Feed Your Skin Product & Brand Banner',
          imageFit: 'contain',
          imageBgClass: 'bg-[#09090B] p-2'
        },
        {
          src: 'assets/images/optimized/admandu-motorcycle-sale-social-media-ad.webp',
          alt: 'Need a Bike? Admandu motorcycle classifieds social post',
          caption: 'Admandu — Need a Bike? Classifieds Social Ad',
          imageFit: 'contain',
          imageBgClass: 'bg-[#09090B] p-2'
        },
        {
          src: 'assets/images/optimized/admandu-car-sale-social-media-ad.webp',
          alt: 'Need a car? Admandu car classifieds social post',
          caption: 'Admandu — Need a Car? Classifieds Social Ad',
          imageFit: 'contain',
          imageBgClass: 'bg-[#09090B] p-2'
        },
        {
          src: 'assets/images/optimized/mogu-mogu-11-flavour-product-banner.webp',
          alt: 'Mogu Mogu You Gotta Chew 11-flavour product banner on icy sky-blue backdrop',
          caption: 'Mogu Mogu — 11-Flavour Product Lineup Banner',
          imageFit: 'contain',
          imageBgClass: 'bg-[#09090B] p-2'
        }
      ],
      linkedCaseStudyId: 'promotional-campaign',
      externalUrl:
        'https://www.behance.net/gallery/166217441/CORNITOS-COOLBERG-Promotional-Campaign'
    }
  ];

  /* ========================================================================
     Case Studies Data (24 Complete Monographs)
     ======================================================================== */

  var CASE_STUDIES = [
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
      coverImage: 'assets/images/optimized/barber-web-ordering-and-pos-ui-design.webp',
      imageAlt: 'Barber POS application booking and checkout screens',
      gallery: [
        {
          src: 'assets/images/optimized/barber-web-ordering-and-pos-ui-design.webp',
          alt: 'Barber POS appointment calendar and tablet checkout',
          caption: '01. Appointment schedule, stylist queue, and live checkout drawer'
        },
        {
          src: 'assets/images/optimized/figma-ui-component-library-design-system.webp',
          alt: 'UI component specification and state tokens',
          caption: '02. Standardized Figma component states for developer handoff'
        }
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
        { name: 'Ivory Text', hex: '#F4F4F5' }
      ],
      deliverables: [
        'Figma User Flows & Interactive Prototypes',
        'Web-Based Client Ordering & Booking UI',
        'Appointment & Stylist Queue POS Screens',
        'Developer-Ready Component Specifications'
      ],
      metrics: [
        { label: 'Checkout Flow', value: '2 Taps', context: 'Streamlined service-to-receipt payment' },
        { label: 'UI Consistency', value: '100%', context: 'Unified tokenized Figma component kit' },
        { label: 'Target Devices', value: 'Web + POS', context: 'Desktop monitor, browser & counter tablet' }
      ]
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
      coverImage: 'assets/images/optimized/android-pos-system-mobile-ui-ux-design.webp',
      imageAlt: 'Android POS system interface screens',
      gallery: [
        {
          src: 'assets/images/optimized/android-pos-system-mobile-ui-ux-design.webp',
          alt: 'Android POS tablet interface displaying category grid and order summary',
          caption: '01. Revamped category navigation and instant order calculation'
        },
        {
          src: 'assets/images/optimized/samrat-web-and-application-ui-dashboard.webp',
          alt: 'Ongoing system UI improvements and reporting workspace',
          caption: '02. Ongoing system UI improvements & analytics consistency'
        }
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
        { name: 'Crisp White', hex: '#F4F4F5' }
      ],
      deliverables: [
        'Android Application UI & System Revamp',
        'Ongoing System UI Improvements & Audits',
        'Item Catalog & Modifier Modal System',
        'Pixel-Perfect Engineering Handoff'
      ],
      metrics: [
        { label: 'Navigation Depth', value: '1 Level', context: 'Eliminated nested sub-menu hunting' },
        { label: 'Touch Targets', value: '48dp+', context: 'Android ergonomic sizing' },
        { label: 'Visual Audit', value: 'AA', context: 'High-contrast indoor & daylight legibility' }
      ]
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
      coverImage: 'assets/images/optimized/coca-cola-nepal-microsite-mobile-ui-ux.webp',
      imageAlt: 'Coca-Cola Nepal mobile app and microsite screens',
      gallery: [
        {
          src: 'assets/images/optimized/coca-cola-nepal-microsite-mobile-ui-ux.webp',
          alt: 'Coca-Cola Nepal mobile rewards and QR bottle scan screens',
          caption: '01. Rewards ledger, festival offers, and QR bottle scan flow'
        },
        {
          src: 'assets/images/optimized/brand-identity-guidelines-and-stationery.webp',
          alt: 'Campaign print and brand visual guidelines',
          caption: '02. Supporting visual identity and print guidelines'
        }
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
        { name: 'Ink Charcoal', hex: '#18181B' }
      ],
      deliverables: [
        'Microsite UI/UX Wireframes & High-Fidelity Screens',
        'Festival Campaign Banner & Card Art Direction',
        'QR Scan & Store Locator User Flows',
        'Social & Motion Promo Visual Assets'
      ],
      metrics: [
        { label: 'Scan-to-Claim', value: '3 Steps', context: 'QR scan to instant reward wallet' },
        { label: 'Campaign Assets', value: 'Multi-Channel', context: 'Microsite + mobile + print parity' },
        { label: 'Prototype Tool', value: 'Figma', context: 'Interactive clickable flow' }
      ]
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
      coverImage: 'assets/images/optimized/bookme-world-himalayan-tour-booking-ui.webp',
      imageAlt: 'Kailash Mansarovar Yatra travel and tour booking platform interface',
      gallery: [
        {
          src: 'assets/images/optimized/bookme-world-himalayan-tour-booking-ui.webp',
          alt: 'Kailash Mansarovar Yatra tour package, itinerary, and booking UI screens',
          caption: '01. Mount Kailash & Kailash Mansarovar Yatra tour booking experience'
        },
        {
          src: 'assets/images/optimized/wordpress-woocommerce-responsive-web-design.webp',
          alt: 'Responsive desktop and mobile views',
          caption: '02. Responsive desktop and mobile booking layout'
        }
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
        { name: 'Deep Obsidian', hex: '#070709' }
      ],
      deliverables: [
        'BookMe World & Travel Platform UI in Figma',
        'WordPress + Elementor Custom Sections',
        'WooCommerce Tour Booking & Inquiry Forms',
        'Cross-Device Responsive QA'
      ],
      metrics: [
        { label: 'Core Stack', value: 'Elementor', context: 'WordPress + WooCommerce ready' },
        { label: 'Search Flow', value: 'Single Bar', context: 'Destination, date & group size' },
        { label: 'Responsive', value: '100%', context: 'Mobile, tablet & desktop verified' }
      ]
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
      coverImage: 'assets/images/optimized/rodhiflix-streaming-and-iptv-platform-ui.webp',
      imageAlt: 'Rodhiflix streaming media platform and IPTV interface',
      gallery: [
        {
          src: 'assets/images/optimized/rodhiflix-streaming-and-iptv-platform-ui.webp',
          alt: 'Rodhiflix and IPTV live channel grid on smart TV and tablet',
          caption: '01. Rodhiflix streaming catalog and IPTV live channel guide'
        },
        {
          src: 'assets/images/optimized/figma-ui-component-library-design-system.webp',
          alt: 'Dark-mode focus states and media UI cards',
          caption: '02. 10-foot TV remote focus states and dark-mode UI tokens'
        }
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
        { name: 'Subtitle Gray', hex: '#A1A1AA' }
      ],
      deliverables: [
        'Rodhiflix Streaming Platform UI',
        'IPTV Set-Top Box & Companion Mobile UI',
        'Dating App Mobile Swipe & Profile Flows',
        'Dark-Mode Media Component Library'
      ],
      metrics: [
        { label: 'Platforms', value: 'TV + Mobile', context: 'Unified IPTV and companion app UX' },
        { label: 'Focus Clarity', value: 'WCAG AA', context: 'High-contrast 10-foot TV navigation' },
        { label: 'Design Tools', value: 'Figma / XD', context: 'Interactive media prototypes' }
      ]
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
      coverImage: 'assets/images/optimized/caro-ui-and-blood-bank-dashboard-ui.webp',
      imageAlt: 'Caro UI and Blood Bank management application interfaces',
      gallery: [
        {
          src: 'assets/images/optimized/caro-ui-and-blood-bank-dashboard-ui.webp',
          alt: 'Blood Bank donor hub and Caro UI across mobile and tablet',
          caption: '01. Blood Bank donor eligibility hub and Caro mobile app views'
        },
        {
          src: 'assets/images/optimized/figma-ui-component-library-design-system.webp',
          alt: 'Form validation and status indicator system',
          caption: '02. Blood-type inventory badges and action cards'
        }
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
        { name: 'Ivory Ink', hex: '#F4F4F5' }
      ],
      deliverables: [
        'Caro UI Application Screens & Flows',
        'Blood Bank Donor & Inventory Dashboard',
        'Emergency Request & Scheduling Prototypes',
        'Responsive Tablet & Smartphone Layouts'
      ],
      metrics: [
        { label: 'Emergency Action', value: '1 Tap', context: 'Direct donor contact & booking' },
        { label: 'Screen Coverage', value: '30+ Views', context: 'Mobile + tablet responsive parity' },
        { label: 'Accessibility', value: 'Text + Hue', context: 'Explicit labels on every alert' }
      ]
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
      coverImage: 'assets/images/optimized/samrat-web-and-application-ui-dashboard.webp',
      imageAlt: 'Samrat UI web and application interface design',
      gallery: [
        {
          src: 'assets/images/optimized/samrat-web-and-application-ui-dashboard.webp',
          alt: 'Samrat UI web and application dashboard workspace',
          caption: '01. Web dashboard hierarchy and tokenized typography scale'
        },
        {
          src: 'assets/images/optimized/figma-ui-component-library-design-system.webp',
          alt: 'Component specifications and dark UI patterns',
          caption: '02. Reusable form, table, and navigation components'
        }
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
        { name: 'Ink Light', hex: '#F4F4F5' }
      ],
      deliverables: [
        'Web & Application Information Architecture',
        'Figma Design System & Interactive Prototype',
        'Responsive Breakpoint Specifications',
        'Developer Handoff Documentation'
      ],
      metrics: [
        { label: 'Device Parity', value: 'Web + App', context: 'Shared visual & interaction language' },
        { label: 'Design Stack', value: 'Figma / XD', context: 'Component-driven handoff' },
        { label: 'Grid System', value: '12-Col', context: 'Fluid responsive alignment' }
      ]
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
      coverImage: 'assets/images/optimized/brand-identity-guidelines-and-stationery.webp',
      imageAlt: 'Brand identity system, logo specimens, and stationery flatlay',
      gallery: [
        {
          src: 'assets/images/optimized/brand-identity-guidelines-and-stationery.webp',
          alt: 'Brand guidelines monograph, business cards, and stationery',
          caption: '01. Logo typography, color systems, and print guidelines'
        },
        {
          src: 'assets/images/optimized/cultural-vector-illustration-and-brand-marks.webp',
          alt: 'Cultural vector illustration and iconography study',
          caption: '02. Custom vector illustration and heritage graphic marks'
        }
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
        { name: 'Deep Ink', hex: '#070709' }
      ],
      deliverables: [
        'Primary & Secondary Logo Marks',
        'Brand Identity Guidelines Book',
        'Packaging, Stationery & Print Collateral',
        'Digital Brand Asset Kits (SVG / PNG / EPS)'
      ],
      metrics: [
        { label: 'Vector Format', value: 'Scalable', context: 'Favicon to large-format print' },
        { label: 'Core Tool', value: 'Illustrator', context: 'Grid-aligned vector construction' },
        { label: 'Asset Kits', value: 'Complete', context: 'Light, dark & monochrome lockups' }
      ]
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
      coverImage: 'assets/images/optimized/digital-signage-and-tvc-motion-production.webp',
      imageAlt: 'Graphic design and TV commercial production workstation with signage posters',
      gallery: [
        {
          src: 'assets/images/optimized/digital-signage-and-tvc-motion-production.webp',
          alt: 'TVC motion timeline and framed digital signage posters',
          caption: '01. TVC After Effects timeline, digital signage, and campaign flyers'
        },
        {
          src: 'assets/images/optimized/promotional-poster-and-print-design.webp',
          alt: 'Exhibition poster and fine-art print study',
          caption: '02. Large-format print and promotional visual craft'
        }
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
        { name: 'Paper Ivory', hex: '#F4F4F5' }
      ],
      deliverables: [
        'TV Commercial (TVC) Motion Graphics & Editing',
        'Digital Signage & Retail Screen Layouts',
        'Social Media Ad Campaigns & GIF Animations',
        'Promotional Flyers, Posters & Marketing Assets'
      ],
      metrics: [
        { label: 'Channels', value: 'TVC + Social', context: 'Broadcast, signage & digital ads' },
        { label: 'Motion Suite', value: 'After Effects', context: 'Broadcast & GIF animation pipeline' },
        { label: 'Campaigns', value: '5+ Years', context: 'Agency & in-house telecom production' }
      ]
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
      coverImage: 'assets/images/optimized/wordpress-woocommerce-responsive-web-design.webp',
      imageAlt: 'Responsive WordPress single-page and e-commerce website across laptop and smartphone',
      gallery: [
        {
          src: 'assets/images/optimized/wordpress-woocommerce-responsive-web-design.webp',
          alt: 'Responsive desktop and mobile website layout',
          caption: '01. Responsive single-page and e-commerce layout implementation'
        },
        {
          src: 'assets/images/optimized/wordpress-elementor-travel-booking-template.webp',
          alt: 'Custom WordPress and Elementor booking template',
          caption: '02. Custom Elementor sections and WooCommerce checkout customization'
        }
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
        { name: 'Clean Chalk', hex: '#F4F4F5' }
      ],
      deliverables: [
        'WordPress Single-Page Websites',
        'WordPress & WooCommerce E-Commerce Stores',
        'Responsive Elementor & HTML/CSS Implementation',
        'Custom Theme, Plugin & Form Configuration'
      ],
      metrics: [
        { label: 'CMS Stack', value: 'WordPress', context: 'Elementor + WooCommerce customization' },
        { label: 'Breakpoints', value: 'Responsive', context: 'Mobile, tablet & desktop QA' },
        { label: 'Design-to-Code', value: 'Pixel-Exact', context: 'Figma UI/UX implementation' }
      ]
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
      coverImage: 'assets/images/optimized/eye-wears-optical-brand-identity-logo-mockups.webp',
      imageAlt: 'Eye Wears optical brand identity logo with 15A9F1 and 0C5FA3 palette and clinic mockups',
      gallery: [
        {
          src: 'assets/images/optimized/eye-wears-optical-brand-identity-logo-mockups.webp',
          alt: 'Eye Wears primary logo mark, brand hex codes, and optometrist clipboard mockup',
          caption: '01. Primary emblem, brand color palette (#15A9F1 & #0C5FA3), and clinic uniform application'
        },
        {
          src: 'assets/images/optimized/eye-wears-optical-brand-guidelines-presentation.webp',
          alt: 'Complete Eye Wears Behance brand presentation including cards, 3D signage, and stationery',
          caption: '02. Full brand presentation: app icons, 3D interior signage, apparel, and textured print cards'
        }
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
        { name: 'Slate Charcoal', hex: '#2B2F36' }
      ],
      deliverables: [
        'Primary Eye & Skyline Emblem & Wordmark',
        'Light, Green & Dark App Icon Variants',
        'Lab Coat, Uniform & Clipboard Branding',
        '3D Wall Signage & Textured Business Cards'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Full brand identity & mockup gallery' },
        { label: 'Brand Palette', value: '#15A9F1', context: 'Optical cyan & #0C5FA3 clinical cobalt' },
        { label: 'Applications', value: '6+ Mockups', context: 'Apparel, cards, 3D wall & print' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/239521921/Eye-Wears-Optical-Brand-Identity-Logo-Mockups'
      }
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
      coverImage: 'assets/images/optimized/lovely-travels-billboard-logo-mockup.webp',
      imageAlt: 'Lovely Travels outdoor billboard logo mockup and visual identity',
      gallery: [
        {
          src: 'assets/images/optimized/lovely-travels-billboard-logo-mockup.webp',
          alt: 'Lovely Travels logo showcased on outdoor sky billboard mockup',
          caption: '01. Outdoor billboard brand showcase'
        },
        {
          src: 'assets/images/optimized/lovely-travels-visual-identity-guidelines.webp',
          alt: 'Full Lovely Travels brand identity board with palette, 3D office wall signage, and stationery pattern',
          caption: '02. Primary lockup, color palette, 3D office wall signage, and pattern assets'
        }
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
        { name: 'Deep Horizon', hex: '#0E1736' }
      ],
      deliverables: [
        'Primary Travel Emblem & Two-Tone Wordmark',
        '3D Interior Reception Wall Signage Mockup',
        'Branded Wave Stationery & Repeat Pattern',
        'Large-Format Outdoor Billboard Presentation'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Full logo, mockups & identity gallery' },
        { label: 'Brand Palette', value: '#18204A', context: 'Midnight navy & #F4A913 sun amber' },
        { label: 'Touchpoints', value: '4+ Formats', context: 'Billboard, 3D wall, pattern & stationery' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/236243105/Lovely-Travels-Logo-Mockups-Visual-Identity'
      }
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
      coverImage: 'assets/images/optimized/drinks-com-np-wine-emblem-logo-design.webp',
      imageAlt: 'Drinks.com.np logo featuring red wine glass icon and bold script wordmark',
      gallery: [
        {
          src: 'assets/images/optimized/drinks-com-np-wine-emblem-logo-design.webp',
          alt: 'Drinks.com.np primary red wine glass emblem and black script wordmark',
          caption: '01. Primary red wine glass mark paired with custom brush script lettering'
        },
        {
          src: 'assets/images/optimized/drinks-com-np-cocktail-emblem-logo-variant.webp',
          alt: 'Drinks.com.np secondary blue cocktail martini glass icon variant',
          caption: '02. Secondary cobalt martini glass lockup for spirits and mixology categories'
        }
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
        { name: 'Pure White', hex: '#FFFFFF' }
      ],
      deliverables: [
        'Custom Script Wordmark Construction',
        'Wine & Cocktail Icon Lockup Variants',
        'Digital Storefront Header & Favicon Assets',
        'Vector Print & Packaging Master Files'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
        { label: 'Variants', value: '2 Lockups', context: 'Wine crimson & cocktail cobalt editions' },
        { label: 'Format', value: 'Vector SVG', context: 'Crisp scaling across web & bottle labels' }
      ],
      externalLink: {
        label: 'View Full Gallery on Behance',
        href: 'https://www.behance.net/gallery/168537777/Logo-design'
      }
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
      coverImage: 'assets/images/optimized/bachak-studios-cultural-media-logo-design.webp',
      imageAlt: 'Bachak Studios gradient magenta-violet whirling emblem and Unwinding some Stories tagline',
      gallery: [
        {
          src: 'assets/images/optimized/bachak-studios-cultural-media-logo-design.webp',
          alt: 'Bachak Studios gradient spiral dancer emblem with wordmark and tagline',
          caption: '01. Bachak Studios emblem — dynamic magenta-to-indigo flow representing narrative motion'
        },
        {
          src: 'assets/images/optimized/kastha-heritage-pagoda-logo-design.webp',
          alt: 'KASTHA Nepali pagoda architectural geometric emblem',
          caption: '02. KASTHA — geometric heritage pagoda mark from the same Nepali brand study'
        }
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
        { name: 'Studio White', hex: '#FFFFFF' }
      ],
      deliverables: [
        'Bachak Studios Primary Emblem & Tagline Lockup',
        'KASTHA Pagoda Heritage Vector Mark',
        'Gradient & Monochrome Brand Variations',
        'Social Avatar & Intro Motion Ready Vectors'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
        { label: 'Brand Marks', value: '2 Studies', context: 'Bachak Studios & KASTHA identity marks' },
        { label: 'Core Tool', value: 'Illustrator', context: 'Precision Bézier curve construction' }
      ],
      externalLink: {
        label: 'View Full Gallery on Behance',
        href: 'https://www.behance.net/gallery/168537777/Logo-design'
      }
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
      coverImage: 'assets/images/optimized/kisimart-ecommerce-marketplace-logo-design.webp',
      imageAlt: 'KisiMart logo with twin slate-grey elephants balancing a shopping cart',
      gallery: [
        {
          src: 'assets/images/optimized/kisimart-ecommerce-marketplace-logo-design.webp',
          alt: 'KisiMart twin elephants balancing shopping cart emblem and wordmark',
          caption: '01. KisiMart — twin elephant characters carrying a geometric retail cart'
        },
        {
          src: 'assets/images/optimized/shopmatix-ecommerce-cart-logo-design.webp',
          alt: 'SHOPMATIX cobalt blue shopping cart logo with retail product icons',
          caption: '02. SHOPMATIX — modular e-commerce cart mark paired with commerce iconography'
        }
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
        { name: 'Clean White', hex: '#FFFFFF' }
      ],
      deliverables: [
        'KisiMart Custom Character Emblem & Wordmark',
        'ShopMatix Modular Retail Cart Logo',
        'Mobile App Icon & Favicon Crops',
        'Full Vector E-Commerce Brand Kit'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
        { label: 'Commerce Marks', value: '2 Brands', context: 'KisiMart & ShopMatix retail identities' },
        { label: 'Scalability', value: '16px–Banner', context: 'Clear from app icons to delivery vans' }
      ],
      externalLink: {
        label: 'View Full Gallery on Behance',
        href: 'https://www.behance.net/gallery/168537777/Logo-design'
      }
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
      coverImage: 'assets/images/optimized/nibha-clothing-fashion-monogram-logo-design.webp',
      imageAlt: 'Nibha Clothing white minimalist draped figure N-monogram logo on deep crimson background',
      gallery: [
        {
          src: 'assets/images/optimized/nibha-clothing-fashion-monogram-logo-design.webp',
          alt: 'Nibha Clothing crimson and white draped silhouette monogram',
          caption: '01. Nibha Clothing — fluid draped silhouette forming a cursive N monogram on deep crimson'
        },
        {
          src: 'assets/images/optimized/rising-rb-service-emblem-logo-design.webp',
          alt: 'Rising R. B Housemaid Service house and broom vector emblem',
          caption: '02. Rising R. B Housemaid Service — crisp geometric home-care emblem from the Behance Logo Design gallery'
        }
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
        { name: 'Fresh Lime', hex: '#84CC16' }
      ],
      deliverables: [
        'Nibha Clothing Monogram & Serif Lockup',
        'Garment Hang-Tag & Woven Label Prep',
        'Rising R. B Service Emblem & Color Kit',
        'Print, Packaging & Social Brand Vectors'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Featured in Logo Design showcase' },
        { label: 'Contrast', value: 'AAA', context: 'Silk white lockup on #A30000 crimson' },
        { label: 'Applications', value: 'Apparel + Web', context: 'Woven tags, bags & social branding' }
      ],
      externalLink: {
        label: 'View Full Gallery on Behance',
        href: 'https://www.behance.net/gallery/168537777/Logo-design'
      }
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
      coverImage: 'assets/images/optimized/blood-donation-platform-ui-ux-design.webp',
      imageAlt: 'Blood Bank Donate blood, Donate life mobile application UI/UX design',
      gallery: [
        {
          src: 'assets/images/optimized/blood-donation-platform-ui-ux-design.webp',
          alt: 'Blood Bank identity emblem and mobile login interface',
          caption: '01. Blood Bank heart-and-drop brand mark and +977 Nepal mobile login flow'
        },
        {
          src: 'assets/images/optimized/caro-ui-and-blood-bank-dashboard-ui.webp',
          alt: 'Blood Bank donor eligibility and stock screens',
          caption: '02. Multi-screen donor dashboard, blood group filters, and emergency request flow'
        }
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
        { name: 'Slate Ink', hex: '#18181B' }
      ],
      deliverables: [
        'Mobile Onboarding & +977 Verification Flow',
        'Blood Group Inventory & Donor Matching UI',
        'Custom Heart-and-Drop Emblem Design',
        'Interactive Figma Mobile Prototype'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Saving Lives with Design UI/UX case study' },
        { label: 'Core Flow', value: '2 Steps', context: 'Mobile sign-in to live donor lookup' },
        { label: 'Design Tool', value: 'Figma', context: 'End-to-end mobile component kit' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/229559737/Saving-Lives-with-Design-Blood-Donation-Platform-UIUX'
      }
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
      coverImage: 'assets/images/optimized/connecting-hearts-dating-app-ui-ux-design.webp',
      imageAlt: 'Connecting Hearts Dating App onboarding UI mobile screens for Matches and Personality Insights',
      gallery: [
        {
          src: 'assets/images/optimized/connecting-hearts-dating-app-ui-ux-design.webp',
          alt: 'Matches and Personality Insights mobile onboarding screens',
          caption: '01. Onboarding carousel highlighting shared interests and personality compatibility'
        }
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
        { name: 'Charcoal Copy', hex: '#27272A' }
      ],
      deliverables: [
        'Onboarding Illustration & Carousel UI',
        'Account Creation & Sign-In Flows',
        'Personality Insights & Interest Cards',
        'iOS Mobile UI Kit in Figma'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Connecting Hearts Dating App UI/UX' },
        { label: 'Focus', value: 'Onboarding', context: '3-screen guided account setup' },
        { label: 'Platform', value: 'iOS UI', context: '48px accessible touch CTAs' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/217114365/Connecting-Hearts-A-Bold-New-Take-on-Dating-App-Design'
      }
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
      coverImage: 'assets/images/optimized/bringing-joy-ngo-website-ui-ux-design.webp',
      imageAlt: 'Bringing Joy to Every Child NGO website UI/UX design displayed on laptops',
      gallery: [
        {
          src: 'assets/images/optimized/bringing-joy-ngo-website-ui-ux-design.webp',
          alt: 'NGO homepage hero and charity projects showcase sections',
          caption: '01. Inclusive care hero banner, mission statement, and Mission Smile 1k project cards'
        }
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
        { name: 'Ink Charcoal', hex: '#18181B' }
      ],
      deliverables: [
        'NGO Homepage & Mission Architecture',
        'Charity Impact Card Grid ("Mission Smile")',
        'Donation Transparency & Storytelling Sections',
        'Responsive Desktop & Laptop Mockups'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Bringing Joy to Every Child NGO UI/UX' },
        { label: 'Layout', value: 'Responsive', context: 'Editorial 3-column mission structure' },
        { label: 'Trust Flow', value: 'Transparent', context: 'Dedicated fund breakdown band' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/218430725/Bringing-Joy-to-Every-Child-NGO-Website-UIUX'
      }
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
      coverImage: 'assets/images/optimized/explore-the-world-travel-website-ui-ux.webp',
      imageAlt: 'Explore the World travel website UI/UX laptop mockup with alpine lake hero',
      gallery: [
        {
          src: 'assets/images/optimized/explore-the-world-travel-website-ui-ux.webp',
          alt: 'Explore the World homepage hero and unified booking search bar',
          caption: '01. Alpine lake hero banner with Explore the World tag and unified search module'
        },
        {
          src: 'assets/images/optimized/bookme-world-himalayan-tour-booking-ui.webp',
          alt: 'Supporting Himalayan tour itinerary and booking layouts',
          caption: '02. Supporting itinerary and package comparison views'
        }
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
        { name: 'Studio Obsidian', hex: '#09090B' }
      ],
      deliverables: [
        'Travel Portal Hero & Carousel Design',
        'Multi-Tab Search Engine (Tours, Hotels, Packages, Rental)',
        'Destination & Activity Navigation Architecture',
        'High-Fidelity Laptop Presentation & Figma Specs'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Explore the World Travel Website UI/UX' },
        { label: 'Booking Tabs', value: '4 Modes', context: 'Tours, Hotels, Packages & Rental' },
        { label: 'Search Fields', value: '4 Inputs', context: 'Location, dates & guest selector' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/217518065/Explore-the-World-UIUX-Design-for-a-Travel-Website'
      }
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
      coverImage: 'assets/images/optimized/iptv-smart-tv-interface-ui-design.webp',
      imageAlt: 'IPTV Interface smart TV launcher, Movies Drama/Comedy, and Nepali Channel List screens',
      gallery: [
        {
          src: 'assets/images/optimized/iptv-smart-tv-interface-ui-design.webp',
          alt: 'IPTV Smart TV home dashboard, movies library, and live channel directory',
          caption: '01. Smart TV home launcher, VOD Movies rail, and live Nepali TV channel directory'
        },
        {
          src: 'assets/images/optimized/rodhiflix-streaming-and-iptv-platform-ui.webp',
          alt: 'Widescreen IPTV viewing experience',
          caption: '02. Multi-device living room viewing setup'
        }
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
        { name: 'Crisp White', hex: '#FFFFFF' }
      ],
      deliverables: [
        'Smart TV Home Launcher & Icon Rail',
        'Live Channel Directory (HD, News, Nepali, Movies, Sports)',
        'VOD Movies Grid (Drama & Comedy)',
        'Subscription Expiry & Device Diagnostics Bar'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'IPTV UI Design showcase' },
        { label: 'Target Screen', value: '10-Foot TV', context: 'Remote D-pad & quick channel jump' },
        { label: 'Categories', value: '9+ Feeds', context: 'Live TV, OTT apps, Movies & EPG' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/203602459/IPTV-UI-Design'
      }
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
      coverImage: 'assets/images/optimized/live-tv-streaming-mobile-app-ui-ux.webp',
      imageAlt: 'Live TV Streaming mobile app UI screens showing authentication, live broadcast player, TV guide, and favorites',
      gallery: [
        {
          src: 'assets/images/optimized/live-tv-streaming-mobile-app-ui-ux.webp',
          alt: 'Complete Live TV Streaming mobile screens layout',
          caption: '01. Auth flows (Login, Sign Up, Password Reset), user profile, live TV player, and Favorite Channels'
        }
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
        { name: 'Highlight Gold', hex: '#FACC15' }
      ],
      deliverables: [
        'Login, Sign-Up & Password Recovery Screens',
        'Live Video Player + Category Filter Chips & TV Guide',
        'Favorite Channels & Broadcast Logo Grid',
        'User Profile & Account Settings Flows'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Live TV Streaming UI/UX Design' },
        { label: 'Auth Options', value: 'Phone + SSO', context: 'Apple, Google & +977 mobile sign-up' },
        { label: 'Channel Filters', value: '6+ Genres', context: 'HD, Nepali, News, Sports & EPG' }
      ],
      externalLink: {
        label: 'View Full Project on Behance',
        href: 'https://www.behance.net/gallery/202899621/Live-TV-Streaming-UIUX-Design'
      }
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
      coverImage: 'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp',
      imageAlt: 'Electric Pagoda Bar & Cafe restaurant social media post campaign collection',
      gallery: [
        {
          src: 'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp',
          alt: 'Electric Pagoda Bar & Cafe social media campaign flatlay overview',
          caption: '01. Complete campaign overview — Electric Pagoda Bar & Cafe, Thamel'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-good-food-menu-social-post.webp',
          alt: 'Good food Good mood signature menu & cocktail social media post',
          caption: '02. "Good food, Good mood" — signature food & cocktail menu creative'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-lunch-hour-offer-social-post.webp',
          alt: 'Lunch hour 15% discount culinary social media creative',
          caption: '03. "Lunch hour" — 15% off March afternoon dining promotion'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-cocktail-happy-hour-social-post.webp',
          alt: 'Happy hour 2:00pm to 6:00pm on cocktails orange splash promo post',
          caption: '04. "Happy hour on cocktails" — 2:00pm–6:00pm citrus splash campaign'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-garden-ambiance-social-post.webp',
          alt: 'Keep Calm Stay Chill hexagonal outdoor garden seating creative',
          caption: '05. "KEEP CALM STAY CHILL" — hexagonal garden ambiance showcase'
        },
        {
          src: 'assets/images/optimized/electric-pagoda-live-music-nights-social-post.webp',
          alt: 'Good Vibes Good Music live acoustic nights Wednesday and Friday post',
          caption: '06. "Good Vibes Good Music" — Wednesday & Friday live music lineup'
        }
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
        { name: 'Night Charcoal', hex: '#141416' }
      ],
      deliverables: [
        'Signature Menu & Order-Now Social Creatives',
        'Lunch Hour & Happy Hour Promotional Posts',
        'Garden Ambiance & Live Music Event Flyers',
        'Cohesive Brand Logo & Contact Footer Grid'
      ],
      metrics: [
        { label: 'Presentation', value: 'Behance', context: 'Restaurant social media post gallery' },
        { label: 'Creatives', value: '5+ Posts', context: 'Food, lunch, cocktails, chill & live music' },
        { label: 'Format', value: '1:1 Square', context: 'Instagram & Facebook feed optimized' }
      ],
      externalLink: {
        label: 'View Full Gallery on Behance',
        href: 'https://www.behance.net/gallery/166218011/Restaurant-social-media-post-design'
      }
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
      coverImage: 'assets/images/optimized/cornitos-coolberg-healthy-snack-drink-banner.webp',
      imageAlt: 'Promotional Campaign creatives featuring Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
      gallery: [
        {
          src: 'assets/images/optimized/cornitos-coolberg-healthy-snack-drink-banner.webp',
          alt: 'Healthy Snack with Healthy Drink Cornitos and Coolberg cross-promotion banner',
          caption: '01. Cornitos & Coolberg — "Healthy Snack with Healthy Drink" retail banner'
        },
        {
          src: 'assets/images/optimized/cornitos-flavours-of-mexico-wide-banner.webp',
          alt: 'Exploring The Flavours of Mexico wide Cornitos product lineup banner',
          caption: '02. Cornitos — "Exploring The Flavours of Mexico" range banner'
        },
        {
          src: 'assets/images/optimized/cornitos-coolberg-combo-offer-1-banner.webp',
          alt: 'Combo Offer 1 featuring Coolberg 6-pack, Cornitos Nacho Crisps, and free opener',
          caption: '03. Cornitos & Coolberg — Combo Offer 1 (Rs. 1,050 bundle)'
        },
        {
          src: 'assets/images/optimized/cornitos-coolberg-combo-offer-3-banner.webp',
          alt: 'Combo Offer 3 family pack bundle with free Coolberg T-shirt and opener',
          caption: '04. Cornitos & Coolberg — Combo Offer 3 family pack & merch bundle'
        },
        {
          src: 'assets/images/optimized/cornitos-pop-n-crunch-discount-promo.webp',
          alt: 'Price Down up to 25% off Cornitos Pop n Crunch super seeds and party mix',
          caption: '05. Cornitos Pop n Crunch — "PRICE DOWN! upto 25%" discount post'
        },
        {
          src: 'assets/images/optimized/skinella-feed-your-skin-product-banner.webp',
          alt: 'Skinella Feed Your Skin wide e-commerce hero banner with fresh superfruits',
          caption: '06. Skinella — "Feed Your Skin" product & superfruit hero banner'
        },
        {
          src: 'assets/images/optimized/admandu-motorcycle-sale-social-media-ad.webp',
          alt: 'Need a Bike? Admandu motorcycle classifieds social media creative',
          caption: '07. Admandu — "Need a Bike?" two-wheeler classifieds promo post'
        },
        {
          src: 'assets/images/optimized/admandu-car-sale-social-media-ad.webp',
          alt: 'Need a car? Admandu automotive classifieds social media creative',
          caption: '08. Admandu — "Need a car?" companion four-wheeler promo post'
        },
        {
          src: 'assets/images/optimized/mogu-mogu-11-flavour-product-banner.webp',
          alt: 'Mogu Mogu You Gotta Chew 11-flavour wide product banner with water splashes',
          caption: '09. Mogu Mogu — 11-flavour retail lineup product banner'
        }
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
        { name: 'Offer Crimson', hex: '#E11D48' }
      ],
      deliverables: [
        'Cornitos & Coolberg Co-Branded Banners & Combo Offers',
        'Skinella "Feed Your Skin" E-Commerce Hero Banner',
        'Admandu Bike & Car Sale Social Media Ads',
        'Mogu Mogu 11-Flavour Retail Lineup Banner'
      ],
      metrics: [
        { label: 'Brands', value: '4 Campaigns', context: 'Cornitos & Coolberg, Skinella, Admandu, Mogu Mogu' },
        { label: 'Creatives', value: '9 Assets', context: 'Wide web banners + 1:1 social promo posts' },
        { label: 'Production', value: 'Photoshop', context: 'Compositing, retouching & typography' }
      ],
      externalLink: {
        label: 'View Campaign Gallery on Behance',
        href: 'https://www.behance.net/gallery/166217441/CORNITOS-COOLBERG-Promotional-Campaign'
      }
    }
  ];

  /* ========================================================================
     SEO Metadata & Responsive Image Dimensions
     ======================================================================== */

  var DEFAULT_SEO = {
    title: 'Ragim Maskey | UI/UX & Graphic Designer in Nepal',
    description:
      'Ragim Maskey is a UI/UX and Graphic Designer in Kathmandu, Nepal, specializing in digital product design, mobile applications, websites, branding and creative visual experiences.',
    keywords:
      'UI/UX Designer in Nepal, UI/UX Designer in Kathmandu, Graphic Designer in Nepal, Product Designer Nepal, Mobile App UI Designer, Website UI Designer, Freelance Graphic Designer Nepal, Digital Product Designer',
    image: 'assets/og-social-card.jpg',
    imageAlt: 'Ragim Maskey — UI/UX & Graphic Designer portfolio preview'
  };

  var SHOWCASE_TABS_SEO = {
    all: DEFAULT_SEO,
    'uiux-app': {
      title: 'UI/UX & Application Design | Ragim Maskey — UI/UX Designer in Nepal',
      description:
        'Explore mobile application UI, POS systems, smart TV IPTV interfaces, and responsive website UI/UX projects designed by Ragim Maskey in Kathmandu, Nepal.',
      keywords:
        'UI/UX Designer in Nepal, Mobile App UI Designer, POS System UI Design, Website UI Designer, Digital Product Designer Kathmandu',
      image: 'assets/images/optimized/blood-donation-platform-ui-ux-design.webp',
      imageAlt: 'UI/UX and Mobile Application Design portfolio by Ragim Maskey'
    },
    'branding-logo': {
      title: 'Brand Identity & Logo Design | Ragim Maskey — Graphic Designer in Nepal',
      description:
        'Logo systems, brand guidelines, mockups, and visual identities created by Ragim Maskey for optical, travel, e-commerce, and cultural brands in Nepal.',
      keywords:
        'Brand Identity Design Nepal, Logo Designer Kathmandu, Graphic Designer in Nepal, Freelance Graphic Designer Nepal',
      image: 'assets/images/optimized/eye-wears-optical-brand-identity-logo-mockups.webp',
      imageAlt: 'Brand Identity and Logo Design portfolio by Ragim Maskey'
    },
    'graphic-advertising': {
      title: 'Graphic Design & Advertising | Ragim Maskey — Kathmandu, Nepal',
      description:
        'Hospitality social media campaigns, digital signage, promotional banners, and TVC motion graphics produced by Ragim Maskey in Kathmandu, Nepal.',
      keywords:
        'Graphic Designer in Nepal, Advertising Campaign Design, Social Media Post Design Nepal, Digital Signage Design Kathmandu',
      image: 'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp',
      imageAlt: 'Graphic Design and Advertising portfolio by Ragim Maskey'
    }
  };

  var CASE_STUDY_SEO = {
    'barber-pos-application': {
      title: 'Barber Web Ordering & POS UI | POS System UI/UX Design — Ragim Maskey',
      description:
        'POS system UI/UX design for a barber shop web ordering, stylist queue, and rapid tablet checkout workflow crafted in Figma by Ragim Maskey in Kathmandu, Nepal.',
      keywords: 'POS System UI/UX Design, Barber POS UI, Product Designer Nepal, Figma UI Design'
    },
    'android-pos-system': {
      title: 'Android POS System UI/UX Design | Mobile Application UI — Ragim Maskey',
      description:
        'Complete Android POS system UI/UX revamp streamlining retail and hospitality navigation hierarchy, 48dp touch targets, and real-time billing in Kathmandu, Nepal.',
      keywords: 'POS System UI/UX Design, Android POS UI, Mobile App UI Designer Nepal'
    },
    'cocacola-nepal-mobile': {
      title: 'Coca-Cola Nepal Microsite & Mobile Application UI Design — Ragim Maskey',
      description:
        'Mobile application UI design and loyalty campaign microsite UX for Coca-Cola Nepal featuring QR bottle scan flows and Kathmandu partner store discovery.',
      keywords: 'Mobile Application UI Design, Microsite UI/UX Nepal, UI/UX Designer in Kathmandu'
    },
    'travel-tour-booking': {
      title: 'Booking Platform UI/UX | BookMe World & Travel Website Design — Ragim Maskey',
      description:
        'Travel booking platform UI/UX and responsive WordPress Elementor design featuring Himalayan itinerary comparison and multi-device reservation flows.',
      keywords: 'Booking Platform UI/UX, Travel Website UI Designer, WordPress Design Nepal'
    },
    'rodhiflix-iptv-platform': {
      title: 'Rodhiflix Streaming & IPTV Platform UI/UX Design — Ragim Maskey',
      description:
        'Streaming media and smart TV IPTV application UI/UX design engineered with 10-foot focus states, EPG channel guides, and companion mobile screens.',
      keywords: 'IPTV UI/UX Design, Streaming Mobile App UI Designer, Digital Product Designer Nepal'
    },
    'caro-blood-bank-ui': {
      title: 'Caro UI & Blood Bank Mobile Application UI Design — Ragim Maskey',
      description:
        'Healthcare mobile and tablet UI/UX case study simplifying blood donation coordination, urgent donor lookup, and appointment scheduling.',
      keywords: 'Mobile Application UI Design, Healthcare UI/UX Nepal, Product Designer Nepal'
    },
    'samrat-web-ui': {
      title: 'Samrat UI — Website & Application Dashboard Design — Ragim Maskey',
      description:
        'Cohesive website and application interface system crafted in Figma with responsive 12-column dashboards and tokenized UI components.',
      keywords: 'Website UI Designer, Dashboard UI/UX Design Nepal, Figma Design System'
    },
    'branding-logo-identity': {
      title: 'Brand Identity & Logo Design Systems Portfolio — Ragim Maskey',
      description:
        'Brand identity and logo design portfolio showcasing scalable vector logotypes, cultural illustrations, print collateral, and guidelines crafted in Nepal.',
      keywords: 'Brand Identity and Logo Design, Graphic Designer in Nepal, Logo Designer Kathmandu'
    },
    'graphic-tvc-production': {
      title: 'Graphic Design, Digital Signage & TVC Advertising — Ragim Maskey',
      description:
        'Graphic design and advertising case study spanning retail digital signage, broadcast TV commercials (TVCs), and After Effects motion graphics in Nepal.',
      keywords: 'Graphic Design and Advertising, Digital Signage Nepal, Motion Graphics Kathmandu'
    },
    'wordpress-web-development': {
      title: 'Website Design Portfolio | WordPress & WooCommerce UI — Ragim Maskey',
      description:
        'Responsive website design portfolio built with Figma, WordPress, Elementor, and WooCommerce for businesses in Kathmandu, Nepal.',
      keywords: 'Website Design Portfolio, Website UI Designer Nepal, WordPress Elementor Designer'
    },
    'eyewears-optical-identity': {
      title: 'Eye Wears Optical — Brand Identity & Logo Design — Ragim Maskey',
      description:
        'Complete optical brand identity and logo mockups for Eye Wears in Kathmandu featuring a dual-tone skyline emblem, signage, apparel, and print stationery.',
      keywords: 'Brand Identity and Logo Design, Optical Logo Design Nepal, Freelance Graphic Designer Nepal'
    },
    'lovely-travels-identity': {
      title: 'Lovely Travels — Brand Identity, Logo & Billboard Mockups — Ragim Maskey',
      description:
        'Visual identity and logo design for Lovely Travels combining aviation and horizon symbolism across outdoor billboards, 3D wall signage, and stationery.',
      keywords: 'Brand Identity and Logo Design, Travel Logo Designer Nepal, Graphic Designer in Kathmandu'
    },
    'drinks-brand-logo': {
      title: 'Drinks.com.np — Custom Script Beverage Logo Design — Ragim Maskey',
      description:
        'Custom brush script wordmark and dual beverage glass emblem logo design crafted for Drinks.com.np in Kathmandu, Nepal.',
      keywords: 'Logo Design Nepal, Beverage Brand Logo, Graphic Designer in Nepal'
    },
    'bachak-studios-logo': {
      title: 'Bachak Studios & Kastha — Cultural Brand Identity & Logo — Ragim Maskey',
      description:
        'Cultural media brand identity and geometric heritage logo marks designed for Bachak Studios and Kastha in Kathmandu, Nepal.',
      keywords: 'Brand Identity and Logo Design, Cultural Logo Design Nepal, Graphic Designer in Nepal'
    },
    'kisimart-brand-logo': {
      title: 'KisiMart & ShopMatix — E-Commerce Brand & Logo Design — Ragim Maskey',
      description:
        'E-commerce marketplace mascot logo design for KisiMart and modular retail cart emblem for ShopMatix by Kathmandu designer Ragim Maskey.',
      keywords: 'E-Commerce Logo Design, Brand Identity Nepal, Graphic Designer in Kathmandu'
    },
    'nibha-clothing-logo': {
      title: 'Nibha Clothing — Fashion Apparel Brand Logo Design — Ragim Maskey',
      description:
        'Minimalist draped silhouette N-monogram fashion apparel logo and brand identity designed by Ragim Maskey in Nepal.',
      keywords: 'Fashion Logo Design, Brand Identity and Logo Design, Graphic Designer in Nepal'
    },
    'blood-donation-platform-uiux': {
      title: 'Blood Donation Platform — Mobile Application UI/UX Design — Ragim Maskey',
      description:
        'Saving Lives with Design: mobile application UI/UX case study for a Nepal blood bank platform with +977 onboarding and rapid donor matching.',
      keywords: 'Mobile Application UI Design, Blood Donation App UI/UX, UI/UX Designer in Nepal'
    },
    'connecting-hearts-dating-ui': {
      title: 'Connecting Hearts — Mobile Dating App UI/UX Design — Ragim Maskey',
      description:
        'Mobile application UI/UX design for Connecting Hearts featuring personality-first onboarding, custom vector illustrations, and accessible iOS UI flows.',
      keywords: 'Mobile Application UI Design, Dating App UI/UX, Mobile App UI Designer Nepal'
    },
    'ngo-website-uiux': {
      title: 'Bringing Joy to Every Child — NGO Website Design UI/UX — Ragim Maskey',
      description:
        'Compassionate NGO website UI/UX design highlighting inclusive special-needs care, charity impact cards, and donor transparency.',
      keywords: 'Website Design Portfolio, NGO Website UI/UX, Website UI Designer Nepal'
    },
    'explore-world-travel-ui': {
      title: 'Explore the World — Travel Booking Platform UI/UX Design — Ragim Maskey',
      description:
        'Booking platform UI/UX and website design uniting alpine destination storytelling with a multi-tab Tours, Hotels, Packages, and Rental search engine.',
      keywords: 'Booking Platform UI/UX, Travel Website Design Portfolio, UI/UX Designer in Nepal'
    },
    'iptv-ui-design-behance': {
      title: 'IPTV Smart TV Interface — Application UI/UX Design — Ragim Maskey',
      description:
        '10-foot Smart TV IPTV application UI/UX design featuring D-pad navigation, VOD movie rails, and live Nepali broadcast channel directories.',
      keywords: 'IPTV UI Design, Smart TV App UI/UX, UI/UX Designer in Kathmandu'
    },
    'live-tv-streaming-uiux': {
      title: 'Live TV Streaming — Mobile Application UI/UX Design — Ragim Maskey',
      description:
        'End-to-end mobile streaming app UI/UX design covering login/OTP onboarding, live TV player, EPG schedule guide, and favorite channels.',
      keywords: 'Mobile Application UI Design, Live TV Streaming App UI/UX, Mobile App UI Designer'
    },
    'restaurant-social-media-posts': {
      title: 'Electric Pagoda — Hospitality Social Media & Advertising Design — Ragim Maskey',
      description:
        'Graphic design and advertising campaign for Electric Pagoda Bar & Cafe in Thamel, Kathmandu covering dining, happy hour, garden ambiance, and live music.',
      keywords: 'Graphic Design and Advertising, Restaurant Social Media Design Nepal, Kathmandu'
    },
    'promotional-campaign': {
      title: 'Multi-Brand Promotional Campaign — Graphic Design & Advertising — Ragim Maskey',
      description:
        'Graphic design and advertising banners for Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu crafted for digital and social media campaigns in Nepal.',
      keywords: 'Graphic Design and Advertising, Promotional Banner Design Nepal, Freelance Graphic Designer Nepal'
    }
  };

  var IMAGE_META = {
    'assets/images/optimized/admandu-car-sale-social-media-ad.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/admandu-motorcycle-sale-social-media-ad.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/android-pos-system-mobile-ui-ux-design.webp': { w: 1200, h: 896, has640: true },
    'assets/images/optimized/bachak-studios-cultural-media-logo-design.webp': { w: 600, h: 600, has640: false },
    'assets/images/optimized/barber-web-ordering-and-pos-ui-design.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/blood-donation-platform-ui-ux-design.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/bookme-world-himalayan-tour-booking-ui.webp': { w: 1400, h: 788, has640: true },
    'assets/images/optimized/brand-identity-guidelines-and-stationery.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/bringing-joy-ngo-website-ui-ux-design.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/caro-ui-and-blood-bank-dashboard-ui.webp': { w: 1200, h: 896, has640: true },
    'assets/images/optimized/coca-cola-nepal-microsite-mobile-ui-ux.webp': { w: 1200, h: 896, has640: true },
    'assets/images/optimized/connecting-hearts-dating-app-ui-ux-design.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/cornitos-coolberg-combo-offer-1-banner.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/cornitos-coolberg-combo-offer-3-banner.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/cornitos-coolberg-healthy-snack-drink-banner.webp': { w: 1200, h: 715, has640: true },
    'assets/images/optimized/cornitos-flavours-of-mexico-wide-banner.webp': { w: 1200, h: 375, has640: true },
    'assets/images/optimized/cornitos-pop-n-crunch-discount-promo.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/cultural-vector-illustration-and-brand-marks.webp': { w: 1200, h: 896, has640: true },
    'assets/images/optimized/digital-signage-and-tvc-motion-production.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/drinks-com-np-cocktail-emblem-logo-variant.webp': { w: 600, h: 600, has640: false },
    'assets/images/optimized/drinks-com-np-wine-emblem-logo-design.webp': { w: 600, h: 600, has640: false },
    'assets/images/optimized/electric-pagoda-cocktail-happy-hour-social-post.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/electric-pagoda-garden-ambiance-social-post.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/electric-pagoda-good-food-menu-social-post.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/electric-pagoda-live-music-nights-social-post.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/electric-pagoda-lunch-hour-offer-social-post.webp': { w: 800, h: 800, has640: true },
    'assets/images/optimized/electric-pagoda-restaurant-social-media-campaign.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/explore-the-world-travel-website-ui-ux.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/eye-wears-optical-brand-guidelines-presentation.webp': { w: 1080, h: 3000, has640: true },
    'assets/images/optimized/eye-wears-optical-brand-identity-logo-mockups.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/figma-ui-component-library-design-system.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/iptv-smart-tv-interface-ui-design.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/kastha-heritage-pagoda-logo-design.webp': { w: 320, h: 320, has640: false },
    'assets/images/optimized/kisimart-ecommerce-marketplace-logo-design.webp': { w: 600, h: 600, has640: false },
    'assets/images/optimized/live-tv-streaming-mobile-app-ui-ux.webp': { w: 808, h: 632, has640: true },
    'assets/images/optimized/lovely-travels-billboard-logo-mockup.webp': { w: 687, h: 538, has640: false },
    'assets/images/optimized/lovely-travels-visual-identity-guidelines.webp': { w: 1080, h: 1920, has640: true },
    'assets/images/optimized/mogu-mogu-11-flavour-product-banner.webp': { w: 1200, h: 375, has640: true },
    'assets/images/optimized/nibha-clothing-fashion-monogram-logo-design.webp': { w: 600, h: 600, has640: false },
    'assets/images/optimized/promotional-poster-and-print-design.webp': { w: 1200, h: 896, has640: true },
    'assets/images/optimized/ragim-maskey-designer-avatar.webp': { w: 320, h: 480, has640: false },
    'assets/images/optimized/ragim-maskey-ui-ux-graphic-designer-portrait.webp': { w: 1086, h: 1448, has640: true },
    'assets/images/optimized/rising-rb-service-emblem-logo-design.webp': { w: 600, h: 848, has640: false },
    'assets/images/optimized/rodhiflix-streaming-and-iptv-platform-ui.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/samrat-web-and-application-ui-dashboard.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/shopmatix-ecommerce-cart-logo-design.webp': { w: 600, h: 848, has640: false },
    'assets/images/optimized/skinella-feed-your-skin-product-banner.webp': { w: 1200, h: 375, has640: true },
    'assets/images/optimized/wordpress-elementor-travel-booking-template.webp': { w: 1376, h: 768, has640: true },
    'assets/images/optimized/wordpress-woocommerce-responsive-web-design.webp': { w: 1200, h: 896, has640: true }
  };

  function getImageSrcset(src) {
    var meta = IMAGE_META[src];
    if (!meta || !meta.has640) return '';
    return src.replace(/\.webp$/, '-640w.webp') + ' 640w, ' + src + ' ' + meta.w + 'w';
  }

  function buildImgAttrs(src, sizesAttr, loadingMode) {
    var meta = IMAGE_META[src];
    var attrs = '';
    var srcset = getImageSrcset(src);
    if (srcset) {
      attrs += ' srcset="' + escapeHtml(srcset) + '"';
      if (sizesAttr) {
        attrs += ' sizes="' + escapeHtml(sizesAttr) + '"';
      }
    }
    if (meta) {
      attrs += ' width="' + meta.w + '" height="' + meta.h + '"';
    }
    attrs += ' loading="' + (loadingMode || 'lazy') + '" decoding="async"';
    return attrs;
  }

  function applyImgMetaToElement(imgEl, src, sizesAttr) {
    if (!imgEl) return;
    var meta = IMAGE_META[src];
    var srcset = getImageSrcset(src);
    if (srcset) {
      imgEl.setAttribute('srcset', srcset);
      if (sizesAttr) {
        imgEl.setAttribute('sizes', sizesAttr);
      } else {
        imgEl.removeAttribute('sizes');
      }
    } else {
      imgEl.removeAttribute('srcset');
      imgEl.removeAttribute('sizes');
    }
    if (meta) {
      imgEl.setAttribute('width', String(meta.w));
      imgEl.setAttribute('height', String(meta.h));
    } else {
      imgEl.removeAttribute('width');
      imgEl.removeAttribute('height');
    }
    imgEl.setAttribute('decoding', 'async');
  }

  function getSiteBaseUrl() {
    if (window.location && /^https?:$/.test(window.location.protocol)) {
      return window.location.origin + window.location.pathname;
    }
    return 'https://ragimmaskey.vercel.app/';
  }

  function getSiteOrigin() {
    if (window.location && /^https?:$/.test(window.location.protocol)) {
      return window.location.origin;
    }
    return 'https://ragimmaskey.vercel.app';
  }

  function setMetaContent(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  }

  function updateDynamicProjectSchema(study, canonicalUrl, imageUrl) {
    var existing = document.getElementById('dynamic-project-schema');
    if (!study) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }

    var baseUrl = getSiteBaseUrl();
    var schemaObj = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: baseUrl
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Selected Works',
              item: baseUrl + '#showcase'
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: study.title,
              item: canonicalUrl
            }
          ]
        },
        {
          '@type': 'CreativeWork',
          name: study.title,
          headline: study.subtitle,
          description: study.summary,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: 'en',
          keywords: study.disciplines.join(', '),
          author: {
            '@type': 'Person',
            name: 'Ragim Maskey',
            url: baseUrl
          },
          creator: {
            '@type': 'Person',
            name: 'Ragim Maskey',
            url: baseUrl
          },
          contentLocation: {
            '@type': 'Place',
            name: study.location
          }
        }
      ]
    };

    if (!existing) {
      existing = document.createElement('script');
      existing.id = 'dynamic-project-schema';
      existing.type = 'application/ld+json';
      document.head.appendChild(existing);
    }
    existing.textContent = JSON.stringify(schemaObj);
  }

  function syncUrlQuery(mode) {
    if (!window.history || !window.history.pushState) return;
    var basePath = window.location.pathname || '/';
    var nextSearch = '';
    if (state.selectedStudyId) {
      nextSearch = '?project=' + encodeURIComponent(state.selectedStudyId);
    } else if (state.activeTab && state.activeTab !== 'all') {
      nextSearch = '?category=' + encodeURIComponent(state.activeTab);
    }
    var targetUrl = basePath + nextSearch + (window.location.hash && !nextSearch ? window.location.hash : '');
    var currentUrl = window.location.pathname + window.location.search + window.location.hash;
    if (targetUrl === currentUrl) return;
    if (mode === 'push') {
      window.history.pushState({ activeTab: state.activeTab, selectedStudyId: state.selectedStudyId }, '', targetUrl);
    } else if (mode === 'replace') {
      window.history.replaceState({ activeTab: state.activeTab, selectedStudyId: state.selectedStudyId }, '', targetUrl);
    }
  }

  function syncSeoMetadata() {
    var baseUrl = getSiteBaseUrl();
    var origin = getSiteOrigin();
    var study = getSelectedStudy();
    var seo = DEFAULT_SEO;
    var canonicalUrl = baseUrl;
    var ogImageRel = DEFAULT_SEO.image;
    var ogImageAlt = DEFAULT_SEO.imageAlt;

    if (study) {
      var custom = CASE_STUDY_SEO[study.id];
      seo = {
        title: (custom && custom.title) || study.title + ' | Ragim Maskey Portfolio',
        description: (custom && custom.description) || study.summary,
        keywords: (custom && custom.keywords) || DEFAULT_SEO.keywords
      };
      canonicalUrl = baseUrl + '?project=' + encodeURIComponent(study.id);
      ogImageRel = study.coverImage || DEFAULT_SEO.image;
      ogImageAlt = study.imageAlt || study.title;
    } else if (state.activeTab && SHOWCASE_TABS_SEO[state.activeTab]) {
      seo = SHOWCASE_TABS_SEO[state.activeTab];
      canonicalUrl =
        state.activeTab === 'all'
          ? baseUrl
          : baseUrl + '?category=' + encodeURIComponent(state.activeTab);
      ogImageRel = seo.image || DEFAULT_SEO.image;
      ogImageAlt = seo.imageAlt || DEFAULT_SEO.imageAlt;
    }

    var absoluteOgImage = /^https?:\/\//i.test(ogImageRel)
      ? ogImageRel
      : origin + '/' + ogImageRel.replace(/^\//, '');

    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[name="keywords"]', seo.keywords);

    var canonicalEl = document.getElementById('canonical-link') || document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:image"]', absoluteOgImage);
    setMetaContent('meta[property="og:image:secure_url"]', absoluteOgImage);
    setMetaContent('meta[property="og:image:alt"]', ogImageAlt);

    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
    setMetaContent('meta[name="twitter:image"]', absoluteOgImage);
    setMetaContent('meta[name="twitter:image:alt"]', ogImageAlt);

    updateDynamicProjectSchema(study, canonicalUrl, absoluteOgImage);
  }

  /* ========================================================================
     Resilient Image Helper
     ======================================================================== */

  function attachResilientFallback(img) {
    if (!img || img.dataset.resilientBound === '1') return;
    img.dataset.resilientBound = '1';
    img.addEventListener('error', function () {
      if (img.dataset.resilientFailed === '1') return;
      img.dataset.resilientFailed = '1';
      var title = img.getAttribute('data-fallback-title') || img.getAttribute('alt') || 'Image preview';
      var fallback = document.createElement('div');
      fallback.className = 'resilient-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.getAttribute('alt') || title);
      fallback.innerHTML =
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(242,183,5,0.7)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<line x1="2" x2="22" y1="2" y2="22" />' +
        '<path d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />' +
        '<line x1="13.5" x2="6" y1="13.5" y2="21" />' +
        '<line x1="18" x2="21" y1="12" y2="15" />' +
        '<path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" />' +
        '<path d="M21 15V5a2 2 0 0 0-2-2H9" />' +
        '</svg>' +
        '<span class="resilient-fallback-title">' +
        escapeHtml(title) +
        '</span>';
      img.replaceWith(fallback);
    });
  }

  document.querySelectorAll('[data-resilient-img]').forEach(attachResilientFallback);

  /* ========================================================================
     Body Scroll Lock Helper
     ======================================================================== */

  var state = {
    activeTab: 'all',
    cardPhotoIndices: {},
    lightboxIndex: null,
    lightboxPhotoIndex: 0,
    selectedStudyId: null,
    drawerTab: 'overview',
    drawerFrameIndex: 0,
    inquiryOpen: false,
    inquiryScope: 'UI/UX',
    inquiryTimeline: '1–2 Months'
  };

  function syncBodyOverflow() {
    var hasOverlay =
      state.lightboxIndex !== null || state.selectedStudyId !== null || state.inquiryOpen;
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
  }

  /* ========================================================================
     Mobile Menu
     ======================================================================== */

  var mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  var mobileMenuEl = document.getElementById('mobile-menu');
  var iconMenuOpen = document.getElementById('icon-menu-open');
  var iconMenuClose = document.getElementById('icon-menu-close');

  function setMobileMenu(open) {
    if (!mobileToggleBtn || !mobileMenuEl) return;
    mobileMenuEl.hidden = !open;
    mobileToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileToggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (iconMenuOpen) iconMenuOpen.hidden = open;
    if (iconMenuClose) iconMenuClose.hidden = !open;
  }

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', function () {
      setMobileMenu(mobileMenuEl.hidden);
    });
  }

  document.querySelectorAll('[data-close-mobile-menu]').forEach(function (el) {
    el.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ========================================================================
     Footer Copy Email
     ======================================================================== */

  var footerCopyBtn = document.getElementById('footer-copy-email');
  var footerCopyIcon = document.getElementById('footer-copy-icon');
  var footerCheckIcon = document.getElementById('footer-check-icon');
  var footerCopyLabel = document.getElementById('footer-copy-label');
  var footerCopyTimer = null;

  function copyEmailToClipboard(onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE_EMAIL).then(
        function () {
          onDone(true);
        },
        function () {
          onDone(false);
        }
      );
    } else {
      onDone(false);
    }
  }

  if (footerCopyBtn) {
    footerCopyBtn.addEventListener('click', function () {
      copyEmailToClipboard(function (ok) {
        if (!ok) return;
        if (footerCopyIcon) footerCopyIcon.hidden = true;
        if (footerCheckIcon) footerCheckIcon.hidden = false;
        if (footerCopyLabel) {
          footerCopyLabel.textContent = 'Copied Email';
          footerCopyLabel.classList.add('text-saffron');
        }
        clearTimeout(footerCopyTimer);
        footerCopyTimer = setTimeout(function () {
          if (footerCopyIcon) footerCopyIcon.hidden = false;
          if (footerCheckIcon) footerCheckIcon.hidden = true;
          if (footerCopyLabel) {
            footerCopyLabel.textContent = PROFILE_EMAIL;
            footerCopyLabel.classList.remove('text-saffron');
          }
        }, 2000);
      });
    });
  }

  /* ========================================================================
     Project Showcase Grid & Tabs
     ======================================================================== */

  var showcaseGrid = document.getElementById('showcase-grid');
  var showcaseTabButtons = document.querySelectorAll('[data-showcase-tab]');

  function getActiveShowcaseItems() {
    if (state.activeTab === 'uiux-app') return UIUX_ITEMS;
    if (state.activeTab === 'branding-logo') return BRANDING_ITEMS;
    if (state.activeTab === 'graphic-advertising') return GRAPHIC_ITEMS;

    var combined = UIUX_ITEMS.concat(BRANDING_ITEMS, GRAPHIC_ITEMS);
    return combined.map(function (item, idx) {
      var copy = {};
      for (var key in item) {
        if (Object.prototype.hasOwnProperty.call(item, key)) {
          copy[key] = item[key];
        }
      }
      copy.index = String(idx + 1).padStart(2, '0');
      return copy;
    });
  }

  function renderShowcaseGrid() {
    if (!showcaseGrid) return;
    var items = getActiveShowcaseItems();
    var html = '';

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var gallery = item.gallery;
      var hasMultiPhoto = Boolean(gallery && gallery.length > 1);
      var currentPhotoIdx = hasMultiPhoto
        ? (state.cardPhotoIndices[item.id] || 0) % gallery.length
        : 0;
      var activeSlide = hasMultiPhoto ? gallery[currentPhotoIdx] : null;
      var currentImage = activeSlide ? activeSlide.src : item.image;
      var currentAlt = activeSlide ? activeSlide.alt : item.imageAlt;
      var currentFit = activeSlide && activeSlide.imageFit ? activeSlide.imageFit : item.imageFit;
      var currentBgClass = resolveBgClass(
        activeSlide && activeSlide.imageBgClass ? activeSlide.imageBgClass : item.imageBgClass
      );
      var captionText = activeSlide && activeSlide.caption ? activeSlide.caption : item.description;

      var multiControlsHtml = '';
      if (hasMultiPhoto) {
        var dotsHtml = '';
        for (var s = 0; s < gallery.length; s++) {
          var isCur = s === currentPhotoIdx;
          dotsHtml +=
            '<button type="button" class="card-gallery-dot' +
            (isCur ? ' is-current' : '') +
            '" data-card-dot="' +
            escapeHtml(item.id) +
            '" data-photo-index="' +
            s +
            '" aria-label="Show photo ' +
            (s + 1) +
            ' of ' +
            gallery.length +
            '" aria-pressed="' +
            (isCur ? 'true' : 'false') +
            '"></button>';
        }

        multiControlsHtml =
          '<div class="card-photo-badge">' +
          (currentPhotoIdx + 1) +
          ' / ' +
          gallery.length +
          '</div>' +
          '<button type="button" class="card-gallery-arrow is-prev" data-card-step="prev" data-card-id="' +
          escapeHtml(item.id) +
          '" data-total="' +
          gallery.length +
          '" aria-label="Previous photo for ' +
          escapeHtml(item.title) +
          '">' +
          '<svg class="icon-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
          '</button>' +
          '<button type="button" class="card-gallery-arrow is-next" data-card-step="next" data-card-id="' +
          escapeHtml(item.id) +
          '" data-total="' +
          gallery.length +
          '" aria-label="Next photo for ' +
          escapeHtml(item.title) +
          '">' +
          '<svg class="icon-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
          '</button>' +
          '<div class="card-gallery-dots" role="group" aria-label="Select photo for ' +
          escapeHtml(item.title) +
          '">' +
          dotsHtml +
          '</div>';
      }

      var imgSizes = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 420px';
      var cardImgAttrs = buildImgAttrs(currentImage, imgSizes, 'lazy');

      html +=
        '<article role="listitem" class="showcase-card">' +
        '<div>' +
        '<div class="card-media-box ' +
        currentBgClass +
        '">' +
        '<button type="button" class="card-img-trigger" data-open-lightbox="' +
        i +
        '" data-photo-index="' +
        currentPhotoIdx +
        '" aria-label="Inspect ' +
        escapeHtml(item.title) +
        ' in fullscreen">' +
        '<img src="' +
        escapeHtml(currentImage) +
        '"' +
        cardImgAttrs +
        ' alt="' +
        escapeHtml(currentAlt) +
        '" class="card-img' +
        (currentFit === 'contain' ? ' is-contain' : '') +
        '" data-resilient-img data-fallback-title="' +
        escapeHtml(item.title) +
        '" />' +
        '</button>' +
        multiControlsHtml +
        '<button type="button" class="card-expand-btn" data-open-lightbox="' +
        i +
        '" data-photo-index="' +
        currentPhotoIdx +
        '" aria-label="Fullscreen view of ' +
        escapeHtml(item.title) +
        '">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>' +
        '</button>' +
        '</div>' +
        '<div class="card-body">' +
        '<div class="card-meta-row">' +
        '<span class="card-index">' +
        escapeHtml(item.index) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(item.discipline) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span class="card-format">' +
        escapeHtml(item.format) +
        '</span>' +
        '</div>' +
        '<h3 class="card-title">' +
        escapeHtml(item.title) +
        '</h3>' +
        '<p class="card-desc">' +
        escapeHtml(captionText) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<div class="card-footer">' +
        '<button type="button" class="card-preview-btn" data-open-lightbox="' +
        i +
        '" data-photo-index="' +
        currentPhotoIdx +
        '">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>' +
        '<span>' +
        (hasMultiPhoto ? 'Multi-Photo View' : 'Preview') +
        '</span>' +
        '</button>' +
        '<a href="?project=' +
        escapeHtml(item.linkedCaseStudyId) +
        '" class="card-case-study-btn" data-open-study="' +
        escapeHtml(item.linkedCaseStudyId) +
        '">' +
        '<span>Case Study</span>' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>' +
        '</a>' +
        '</div>' +
        '</article>';
    }

    showcaseGrid.innerHTML = html;
    showcaseGrid.querySelectorAll('[data-resilient-img]').forEach(attachResilientFallback);
  }

  function syncShowcaseTabButtons() {
    showcaseTabButtons.forEach(function (other) {
      var active = other.getAttribute('data-showcase-tab') === state.activeTab;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  showcaseTabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tabId = btn.getAttribute('data-showcase-tab');
      if (!tabId) return;
      state.activeTab = tabId;
      state.lightboxIndex = null;
      syncBodyOverflow();
      if (lightboxEl) lightboxEl.hidden = true;

      syncShowcaseTabButtons();
      renderShowcaseGrid();
      syncUrlQuery('push');
      syncSeoMetadata();
    });
  });

  if (showcaseGrid) {
    showcaseGrid.addEventListener('click', function (e) {
      var target = e.target;

      var stepBtn = target.closest('[data-card-step]');
      if (stepBtn) {
        e.stopPropagation();
        var itemId = stepBtn.getAttribute('data-card-id');
        var total = Number(stepBtn.getAttribute('data-total')) || 1;
        var dir = stepBtn.getAttribute('data-card-step');
        if (total > 1 && itemId) {
          var current = state.cardPhotoIndices[itemId] || 0;
          state.cardPhotoIndices[itemId] =
            dir === 'next' ? (current + 1) % total : (current - 1 + total) % total;
          renderShowcaseGrid();
        }
        return;
      }

      var dotBtn = target.closest('[data-card-dot]');
      if (dotBtn) {
        e.stopPropagation();
        var dotItemId = dotBtn.getAttribute('data-card-dot');
        var photoIdx = Number(dotBtn.getAttribute('data-photo-index')) || 0;
        if (dotItemId) {
          state.cardPhotoIndices[dotItemId] = photoIdx;
          renderShowcaseGrid();
        }
        return;
      }

      var lbBtn = target.closest('[data-open-lightbox]');
      if (lbBtn) {
        var cardIdx = Number(lbBtn.getAttribute('data-open-lightbox'));
        var startPhoto = Number(lbBtn.getAttribute('data-photo-index')) || 0;
        openLightbox(cardIdx, startPhoto);
        return;
      }

      var studyBtn = target.closest('[data-open-study]');
      if (studyBtn) {
        if (studyBtn.tagName === 'A') e.preventDefault();
        var studyId = studyBtn.getAttribute('data-open-study');
        if (studyId) openDrawer(studyId);
      }
    });
  }

  /* ========================================================================
     Fullscreen Lightbox Modal
     ======================================================================== */

  var lightboxEl = document.getElementById('showcase-lightbox');
  var lbIndexEl = document.getElementById('lightbox-index');
  var lbTitleEl = document.getElementById('lightbox-title');
  var lbFormatEl = document.getElementById('lightbox-format');
  var lbImgEl = document.getElementById('lightbox-img');
  var lbPhotoPrevBtn = document.getElementById('lightbox-photo-prev');
  var lbPhotoNextBtn = document.getElementById('lightbox-photo-next');
  var lbThumbsEl = document.getElementById('lightbox-thumbs');
  var lbCounterEl = document.getElementById('lightbox-photo-counter');
  var lbCaptionEl = document.getElementById('lightbox-caption-text');
  var lbBehanceEl = document.getElementById('lightbox-behance-link');
  var lbOpenStudyBtn = document.getElementById('lightbox-open-study');
  var lbProjectPrevBtn = document.getElementById('lightbox-project-prev');
  var lbProjectNextBtn = document.getElementById('lightbox-project-next');
  var lbCloseBtn = document.getElementById('lightbox-close');

  function getActiveLightboxContext() {
    if (state.lightboxIndex === null) return null;
    var items = getActiveShowcaseItems();
    var item = items[state.lightboxIndex] || null;
    if (!item) return null;
    var gallery =
      item.gallery && item.gallery.length > 0
        ? item.gallery
        : [{ src: item.image, alt: item.imageAlt }];
    var photoIdx = state.lightboxPhotoIndex % gallery.length;
    if (photoIdx < 0) photoIdx += gallery.length;
    var slide = gallery[photoIdx] || gallery[0];
    return { items: items, item: item, gallery: gallery, photoIdx: photoIdx, slide: slide };
  }

  function renderLightbox() {
    var ctx = getActiveLightboxContext();
    if (!ctx || !lightboxEl) {
      if (lightboxEl) lightboxEl.hidden = true;
      syncBodyOverflow();
      return;
    }

    lightboxEl.hidden = false;
    syncBodyOverflow();

    if (lbIndexEl) lbIndexEl.textContent = ctx.item.index;
    if (lbTitleEl) lbTitleEl.textContent = ctx.item.title;
    if (lbFormatEl) lbFormatEl.textContent = ctx.item.format;

    if (lbImgEl) {
      lbImgEl.src = ctx.slide.src;
      lbImgEl.alt = ctx.slide.alt;
      applyImgMetaToElement(lbImgEl, ctx.slide.src, '90vw');
      lbImgEl.removeAttribute('referrerpolicy');
    }

    var isMulti = ctx.gallery.length > 1;
    if (lbPhotoPrevBtn) lbPhotoPrevBtn.hidden = !isMulti;
    if (lbPhotoNextBtn) lbPhotoNextBtn.hidden = !isMulti;

    if (lbThumbsEl) {
      lbThumbsEl.hidden = !isMulti;
      if (isMulti) {
        var thumbsHtml = '';
        for (var i = 0; i < ctx.gallery.length; i++) {
          var slide = ctx.gallery[i];
          var isCur = i === ctx.photoIdx;
          thumbsHtml +=
            '<button type="button" class="lightbox-thumb-btn' +
            (isCur ? ' is-current' : '') +
            '" data-lb-thumb="' +
            i +
            '" aria-label="Select photo ' +
            (i + 1) +
            ': ' +
            escapeHtml(slide.caption || slide.alt) +
            '" aria-pressed="' +
            (isCur ? 'true' : 'false') +
            '">' +
            '<img src="' +
            escapeHtml(slide.src) +
            '"' +
            buildImgAttrs(slide.src, '56px', 'lazy') +
            ' alt="' +
            escapeHtml(slide.alt) +
            '" class="lightbox-thumb-img" />' +
            '</button>';
        }
        lbThumbsEl.innerHTML = thumbsHtml;
      } else {
        lbThumbsEl.innerHTML = '';
      }
    }

    if (lbCounterEl) {
      lbCounterEl.hidden = !isMulti;
      if (isMulti) {
        lbCounterEl.textContent = 'Photo ' + (ctx.photoIdx + 1) + '/' + ctx.gallery.length + ' ·';
      }
    }

    if (lbCaptionEl) {
      lbCaptionEl.textContent = ctx.slide.caption || ctx.item.description;
    }

    if (lbBehanceEl) {
      if (ctx.item.externalUrl) {
        lbBehanceEl.href = ctx.item.externalUrl;
        lbBehanceEl.hidden = false;
      } else {
        lbBehanceEl.hidden = true;
      }
    }
  }

  function openLightbox(cardIdx, photoIdx) {
    state.lightboxIndex = cardIdx;
    state.lightboxPhotoIndex = photoIdx || 0;
    renderLightbox();
  }

  function closeLightbox() {
    state.lightboxIndex = null;
    renderLightbox();
  }

  function stepLightboxProject(direction) {
    var items = getActiveShowcaseItems();
    if (state.lightboxIndex === null || items.length === 0) return;
    state.lightboxIndex =
      direction === 'next'
        ? (state.lightboxIndex + 1) % items.length
        : (state.lightboxIndex - 1 + items.length) % items.length;
    state.lightboxPhotoIndex = 0;
    renderLightbox();
  }

  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);

  if (lbPhotoPrevBtn) {
    lbPhotoPrevBtn.addEventListener('click', function () {
      var ctx = getActiveLightboxContext();
      if (!ctx || ctx.gallery.length <= 1) return;
      state.lightboxPhotoIndex =
        (ctx.photoIdx - 1 + ctx.gallery.length) % ctx.gallery.length;
      renderLightbox();
    });
  }

  if (lbPhotoNextBtn) {
    lbPhotoNextBtn.addEventListener('click', function () {
      var ctx = getActiveLightboxContext();
      if (!ctx || ctx.gallery.length <= 1) return;
      state.lightboxPhotoIndex = (ctx.photoIdx + 1) % ctx.gallery.length;
      renderLightbox();
    });
  }

  if (lbThumbsEl) {
    lbThumbsEl.addEventListener('click', function (e) {
      var thumbBtn = e.target.closest('[data-lb-thumb]');
      if (!thumbBtn) return;
      state.lightboxPhotoIndex = Number(thumbBtn.getAttribute('data-lb-thumb')) || 0;
      renderLightbox();
    });
  }

  if (lbOpenStudyBtn) {
    lbOpenStudyBtn.addEventListener('click', function () {
      var ctx = getActiveLightboxContext();
      if (!ctx) return;
      var id = ctx.item.linkedCaseStudyId;
      closeLightbox();
      openDrawer(id);
    });
  }

  if (lbProjectPrevBtn) {
    lbProjectPrevBtn.addEventListener('click', function () {
      stepLightboxProject('prev');
    });
  }

  if (lbProjectNextBtn) {
    lbProjectNextBtn.addEventListener('click', function () {
      stepLightboxProject('next');
    });
  }

  /* ========================================================================
     Case Study Slide-Over Drawer
     ======================================================================== */

  var drawerEl = document.getElementById('case-study-drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var drawerCloseBtn = document.getElementById('drawer-close');
  var drawerIndexEl = document.getElementById('drawer-index');
  var drawerClientEl = document.getElementById('drawer-client');
  var drawerScrollBody = document.getElementById('drawer-scroll-body');
  var drawerDisciplinesEl = document.getElementById('drawer-disciplines');
  var drawerRoleEl = document.getElementById('drawer-role');
  var drawerLocationEl = document.getElementById('drawer-location');
  var drawerYearEl = document.getElementById('drawer-year');
  var drawerTitleEl = document.getElementById('case-study-drawer-title');
  var drawerSubtitleEl = document.getElementById('drawer-subtitle');
  var drawerMainImg = document.getElementById('drawer-main-img');
  var drawerThumbsEl = document.getElementById('drawer-thumbs');
  var drawerTabButtons = document.querySelectorAll('[data-drawer-tab]');
  var drawerTabContentEl = document.getElementById('drawer-tab-content');
  var drawerPrevBtn = document.getElementById('drawer-prev');
  var drawerNextBtn = document.getElementById('drawer-next');
  var drawerSimilarBtn = document.getElementById('drawer-similar-btn');

  function getSelectedStudy() {
    if (!state.selectedStudyId) return null;
    for (var i = 0; i < CASE_STUDIES.length; i++) {
      if (CASE_STUDIES[i].id === state.selectedStudyId) return CASE_STUDIES[i];
    }
    return null;
  }

  function renderDrawerTabContent(study) {
    if (!drawerTabContentEl) return;

    if (state.drawerTab === 'overview') {
      drawerTabContentEl.innerHTML =
        '<div>' +
        '<h3 class="drawer-section-heading">Project Context</h3>' +
        '<p class="drawer-copy">' +
        escapeHtml(study.summary) +
        '</p>' +
        '</div>' +
        '<div class="drawer-two-col">' +
        '<div>' +
        '<h4 class="drawer-section-heading">The Challenge</h4>' +
        '<p class="drawer-copy">' +
        escapeHtml(study.challenge) +
        '</p>' +
        '</div>' +
        '<div>' +
        '<h4 class="drawer-section-heading">Studio Solution</h4>' +
        '<p class="drawer-copy">' +
        escapeHtml(study.solution) +
        '</p>' +
        '</div>' +
        '</div>';
      return;
    }

    if (state.drawerTab === 'system') {
      var swatchesHtml = '';
      for (var p = 0; p < study.palette.length; p++) {
        var swatch = study.palette[p];
        swatchesHtml +=
          '<div class="palette-card">' +
          '<div class="palette-swatch" style="background-color:' +
          escapeHtml(swatch.hex) +
          '"></div>' +
          '<div class="palette-name">' +
          escapeHtml(swatch.name) +
          '</div>' +
          '<div class="palette-hex">' +
          escapeHtml(swatch.hex) +
          '</div>' +
          '</div>';
      }

      var deliverablesHtml = '';
      for (var d = 0; d < study.deliverables.length; d++) {
        deliverablesHtml +=
          '<li class="deliverable-item">' +
          '<svg class="icon-16 deliverable-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
          '<span>' +
          escapeHtml(study.deliverables[d]) +
          '</span>' +
          '</li>';
      }

      drawerTabContentEl.innerHTML =
        '<div>' +
        '<h3 class="drawer-section-heading">Design Direction &amp; Craft Notes</h3>' +
        '<p class="drawer-copy">' +
        escapeHtml(study.craftNotes) +
        '</p>' +
        '</div>' +
        '<div class="drawer-divider-block">' +
        '<h4 class="drawer-section-heading">Typographic Pairing</h4>' +
        '<p class="drawer-typo-pair">' +
        escapeHtml(study.typographyPair) +
        '</p>' +
        '</div>' +
        '<div class="drawer-divider-block">' +
        '<h4 class="drawer-section-heading">Color System Swatches</h4>' +
        '<div class="drawer-palette-grid">' +
        swatchesHtml +
        '</div>' +
        '</div>' +
        '<div class="drawer-divider-block">' +
        '<h4 class="drawer-section-heading">Key Deliverables</h4>' +
        '<ul class="deliverables-list">' +
        deliverablesHtml +
        '</ul>' +
        '</div>';
      return;
    }

    var metricsHtml = '';
    for (var m = 0; m < study.metrics.length; m++) {
      var metric = study.metrics[m];
      metricsHtml +=
        '<div class="metric-card">' +
        '<div class="metric-value">' +
        escapeHtml(metric.value) +
        '</div>' +
        '<div class="metric-label">' +
        escapeHtml(metric.label) +
        '</div>' +
        '<p class="metric-context">' +
        escapeHtml(metric.context) +
        '</p>' +
        '</div>';
    }

    var testimonialHtml = '';
    if (study.testimonial) {
      testimonialHtml =
        '<div class="testimonial-card">' +
        '<p class="testimonial-quote">“' +
        escapeHtml(study.testimonial.quote) +
        '”</p>' +
        '<div class="testimonial-author-row">' +
        '<span class="testimonial-author">' +
        escapeHtml(study.testimonial.author) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(study.testimonial.role) +
        '</span>' +
        '</div>' +
        '</div>';
    }

    var extLinkHtml = '';
    if (study.externalLink) {
      extLinkHtml =
        '<div>' +
        '<a href="' +
        escapeHtml(study.externalLink.href) +
        '" target="_blank" rel="noopener noreferrer" class="external-study-link">' +
        '<span>' +
        escapeHtml(study.externalLink.label) +
        '</span>' +
        '<svg class="icon-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>' +
        '</a>' +
        '</div>';
    }

    drawerTabContentEl.innerHTML =
      '<div class="outcomes-metrics-grid">' +
      metricsHtml +
      '</div>' +
      testimonialHtml +
      extLinkHtml;
  }

  function renderDrawer() {
    var study = getSelectedStudy();
    if (!study || !drawerEl) {
      if (drawerEl) drawerEl.hidden = true;
      syncBodyOverflow();
      return;
    }

    drawerEl.hidden = false;
    syncBodyOverflow();

    var gallery =
      study.gallery && study.gallery.length > 0
        ? study.gallery
        : [{ src: study.coverImage, alt: study.imageAlt, caption: study.title }];
    var frame = gallery[state.drawerFrameIndex] || gallery[0];

    if (drawerIndexEl) {
      drawerIndexEl.textContent =
        study.index + ' / ' + String(CASE_STUDIES.length).padStart(2, '0');
    }
    if (drawerClientEl) drawerClientEl.textContent = study.client;
    if (drawerDisciplinesEl) drawerDisciplinesEl.textContent = study.disciplines.join(' & ');
    if (drawerRoleEl) drawerRoleEl.textContent = study.role;
    if (drawerLocationEl) drawerLocationEl.textContent = study.location;
    if (drawerYearEl) drawerYearEl.textContent = study.year;
    if (drawerTitleEl) drawerTitleEl.textContent = study.title;
    if (drawerSubtitleEl) drawerSubtitleEl.textContent = study.subtitle;

    if (drawerMainImg) {
      drawerMainImg.src = frame.src;
      drawerMainImg.alt = frame.alt;
      applyImgMetaToElement(drawerMainImg, frame.src, '(max-width: 767px) 100vw, 704px');
      drawerMainImg.removeAttribute('referrerpolicy');
    }

    if (drawerThumbsEl) {
      var hasMulti = gallery.length > 1;
      drawerThumbsEl.hidden = !hasMulti;
      if (hasMulti) {
        var thumbsHtml = '';
        for (var i = 0; i < gallery.length; i++) {
          var item = gallery[i];
          var isCur = i === state.drawerFrameIndex;
          thumbsHtml +=
            '<button type="button" class="drawer-thumb-btn' +
            (isCur ? ' is-current' : '') +
            '" data-drawer-frame="' +
            i +
            '" aria-label="View frame ' +
            (i + 1) +
            ': ' +
            escapeHtml(item.caption) +
            '" aria-pressed="' +
            (isCur ? 'true' : 'false') +
            '">' +
            '<img src="' +
            escapeHtml(item.src) +
            '"' +
            buildImgAttrs(item.src, '80px', 'lazy') +
            ' alt="' +
            escapeHtml(item.alt) +
            '" class="drawer-thumb-img" />' +
            '</button>';
        }
        drawerThumbsEl.innerHTML = thumbsHtml;
      } else {
        drawerThumbsEl.innerHTML = '';
      }
    }

    drawerTabButtons.forEach(function (tabBtn) {
      var active = tabBtn.getAttribute('data-drawer-tab') === state.drawerTab;
      tabBtn.classList.toggle('is-active', active);
      tabBtn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    renderDrawerTabContent(study);
  }

  function openDrawer(studyId, skipUrlPush) {
    state.selectedStudyId = studyId;
    state.drawerTab = 'overview';
    state.drawerFrameIndex = 0;
    renderDrawer();
    if (!skipUrlPush) {
      syncUrlQuery('push');
    }
    syncSeoMetadata();
    if (drawerScrollBody) drawerScrollBody.scrollTop = 0;
  }

  function closeDrawer(skipUrlPush) {
    state.selectedStudyId = null;
    renderDrawer();
    if (!skipUrlPush) {
      syncUrlQuery('push');
    }
    syncSeoMetadata();
  }

  function stepDrawerStudy(direction) {
    if (!state.selectedStudyId) return;
    var currentIdx = -1;
    for (var i = 0; i < CASE_STUDIES.length; i++) {
      if (CASE_STUDIES[i].id === state.selectedStudyId) {
        currentIdx = i;
        break;
      }
    }
    if (currentIdx === -1) {
      openDrawer(CASE_STUDIES[0].id);
      return;
    }
    var nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % CASE_STUDIES.length
        : (currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    openDrawer(CASE_STUDIES[nextIdx].id);
  }

  if (drawerBackdrop) drawerBackdrop.addEventListener('click', function () { closeDrawer(); });
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', function () { closeDrawer(); });

  if (drawerThumbsEl) {
    drawerThumbsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-drawer-frame]');
      if (!btn) return;
      state.drawerFrameIndex = Number(btn.getAttribute('data-drawer-frame')) || 0;
      renderDrawer();
    });
  }

  drawerTabButtons.forEach(function (tabBtn) {
    tabBtn.addEventListener('click', function () {
      var tab = tabBtn.getAttribute('data-drawer-tab');
      if (!tab) return;
      state.drawerTab = tab;
      renderDrawer();
    });
  });

  if (drawerPrevBtn) {
    drawerPrevBtn.addEventListener('click', function () {
      stepDrawerStudy('prev');
    });
  }

  if (drawerNextBtn) {
    drawerNextBtn.addEventListener('click', function () {
      stepDrawerStudy('next');
    });
  }

  if (drawerSimilarBtn) {
    drawerSimilarBtn.addEventListener('click', function () {
      var study = getSelectedStudy();
      if (!study) return;
      var disc = study.primaryDiscipline || 'UI/UX';
      var title = study.title;
      closeDrawer();
      openInquiryModal(disc, title);
    });
  }

  /* ========================================================================
     Project Inquiry Modal
     ======================================================================== */

  var inquiryModalEl = document.getElementById('inquiry-modal');
  var inquiryBackdrop = document.getElementById('inquiry-backdrop');
  var inquiryCloseBtn = document.getElementById('inquiry-close');
  var inquiryFormEl = document.getElementById('inquiry-form');
  var inquirySuccessEl = document.getElementById('inquiry-success');
  var inquiryNameInput = document.getElementById('inquiry-name');
  var inquiryEmailInput = document.getElementById('inquiry-email');
  var inquiryBriefInput = document.getElementById('inquiry-brief');
  var inquiryErrorEl = document.getElementById('inquiry-error');
  var inquirySuccessTitle = document.getElementById('inquiry-success-title');
  var inquirySuccessDesc = document.getElementById('inquiry-success-desc');
  var inquiryMailtoLink = document.getElementById('inquiry-mailto-link');
  var scopeButtons = document.querySelectorAll('[data-scope]');
  var timelineButtons = document.querySelectorAll('[data-timeline]');
  var inquiryCopyInline = document.getElementById('inquiry-copy-inline');
  var inquiryCopySuccess = document.getElementById('inquiry-copy-success');

  function syncScopeButtons() {
    scopeButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-scope') === state.inquiryScope);
    });
  }

  function syncTimelineButtons() {
    timelineButtons.forEach(function (btn) {
      btn.classList.toggle(
        'is-active',
        btn.getAttribute('data-timeline') === state.inquiryTimeline
      );
    });
  }

  function openInquiryModal(discipline, referenceProject) {
    state.inquiryScope = discipline === 'Graphic Design' ? 'Graphic Design' : 'UI/UX';
    state.inquiryOpen = true;
    state.selectedStudyId = null;
    renderDrawer();

    syncScopeButtons();
    syncTimelineButtons();

    if (inquiryFormEl) inquiryFormEl.hidden = false;
    if (inquirySuccessEl) inquirySuccessEl.hidden = true;
    if (inquiryErrorEl) inquiryErrorEl.hidden = true;

    if (referenceProject && inquiryBriefInput) {
      inquiryBriefInput.value =
        'Hi Ragim, I would like to discuss a project similar in craft to "' +
        referenceProject +
        '".';
    }

    if (inquiryModalEl) inquiryModalEl.hidden = false;
    syncBodyOverflow();
  }

  function closeInquiryModal() {
    state.inquiryOpen = false;
    if (inquiryModalEl) inquiryModalEl.hidden = true;
    if (inquiryFormEl) inquiryFormEl.hidden = false;
    if (inquirySuccessEl) inquirySuccessEl.hidden = true;
    if (inquiryErrorEl) inquiryErrorEl.hidden = true;
    syncBodyOverflow();
  }

  document.querySelectorAll('[data-open-inquiry]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var disc = trigger.getAttribute('data-open-inquiry') || 'UI/UX';
      openInquiryModal(disc);
    });
  });

  if (inquiryBackdrop) inquiryBackdrop.addEventListener('click', closeInquiryModal);
  if (inquiryCloseBtn) inquiryCloseBtn.addEventListener('click', closeInquiryModal);

  scopeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.inquiryScope = btn.getAttribute('data-scope') || 'UI/UX';
      syncScopeButtons();
    });
  });

  timelineButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.inquiryTimeline = btn.getAttribute('data-timeline') || '1–2 Months';
      syncTimelineButtons();
    });
  });

  function bindInquiryCopy(buttonEl, defaultLabel, copiedLabel) {
    if (!buttonEl) return;
    var timer = null;
    buttonEl.addEventListener('click', function () {
      copyEmailToClipboard(function (ok) {
        if (!ok) return;
        var copyIcon = buttonEl.querySelector('[data-copy-icon]');
        var checkIcon = buttonEl.querySelector('[data-check-icon]');
        var textSpan = buttonEl.querySelector('[data-copy-text]');
        if (copyIcon) copyIcon.hidden = true;
        if (checkIcon) checkIcon.hidden = false;
        if (textSpan) {
          textSpan.textContent = copiedLabel;
          textSpan.classList.add('text-saffron');
        }
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (copyIcon) copyIcon.hidden = false;
          if (checkIcon) checkIcon.hidden = true;
          if (textSpan) {
            textSpan.textContent = defaultLabel;
            textSpan.classList.remove('text-saffron');
          }
        }, 2000);
      });
    });
  }

  bindInquiryCopy(inquiryCopyInline, 'Copy ' + PROFILE_EMAIL, 'Copied ' + PROFILE_EMAIL);
  bindInquiryCopy(inquiryCopySuccess, PROFILE_EMAIL, 'Copied Email');

  if (inquiryFormEl) {
    inquiryFormEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameVal = inquiryNameInput ? inquiryNameInput.value.trim() : '';
      var emailVal = inquiryEmailInput ? inquiryEmailInput.value.trim() : '';
      var briefVal = inquiryBriefInput ? inquiryBriefInput.value.trim() : '';

      if (!nameVal || !emailVal || emailVal.indexOf('@') === -1 || !briefVal) {
        if (inquiryErrorEl) {
          inquiryErrorEl.textContent =
            'Please enter your name, a valid email address, and a brief overview of your project.';
          inquiryErrorEl.hidden = false;
        }
        return;
      }

      if (inquiryErrorEl) inquiryErrorEl.hidden = true;
      inquiryFormEl.hidden = true;
      if (inquirySuccessEl) inquirySuccessEl.hidden = false;

      if (inquirySuccessTitle) {
        inquirySuccessTitle.textContent = 'Brief Prepared for ' + nameVal;
      }
      if (inquirySuccessDesc) {
        inquirySuccessDesc.innerHTML =
          'Your inquiry details for <strong>' +
          escapeHtml(state.inquiryScope) +
          '</strong> (' +
          escapeHtml(state.inquiryTimeline) +
          ') are ready. Send directly via your mail client or copy the studio email address below.';
      }
      if (inquiryMailtoLink) {
        inquiryMailtoLink.href =
          'mailto:' +
          PROFILE_EMAIL +
          '?subject=' +
          encodeURIComponent(
            'Studio Inquiry: ' + state.inquiryScope + ' — ' + (nameVal || 'New Project')
          ) +
          '&body=' +
          encodeURIComponent(
            'Name: ' +
              nameVal +
              '\nEmail: ' +
              emailVal +
              '\nScope: ' +
              state.inquiryScope +
              '\nTimeline: ' +
              state.inquiryTimeline +
              '\n\nProject Brief:\n' +
              briefVal
          );
      }
    });
  }

  /* ========================================================================
     Global Keyboard Shortcuts (Modals & Drawer)
     ======================================================================== */

  window.addEventListener('keydown', function (event) {
    if (state.inquiryOpen) {
      if (event.key === 'Escape') closeInquiryModal();
      return;
    }

    if (state.selectedStudyId) {
      if (event.key === 'Escape') {
        closeDrawer();
      } else if (event.key === 'ArrowLeft') {
        stepDrawerStudy('prev');
      } else if (event.key === 'ArrowRight') {
        stepDrawerStudy('next');
      }
      return;
    }

    if (state.lightboxIndex !== null) {
      var ctx = getActiveLightboxContext();
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        if (ctx && ctx.gallery.length > 1) {
          state.lightboxPhotoIndex =
            (ctx.photoIdx - 1 + ctx.gallery.length) % ctx.gallery.length;
          renderLightbox();
        } else {
          stepLightboxProject('prev');
        }
      } else if (event.key === 'ArrowRight') {
        if (ctx && ctx.gallery.length > 1) {
          state.lightboxPhotoIndex = (ctx.photoIdx + 1) % ctx.gallery.length;
          renderLightbox();
        } else {
          stepLightboxProject('next');
        }
      }
    }
  });

  /* ========================================================================
     URL Routing Sync & Initial Render
     ======================================================================== */

  function applyStateFromUrl() {
    var params = new URLSearchParams(window.location.search || '');
    var categoryParam = params.get('category');
    var projectParam = params.get('project');

    if (categoryParam && SHOWCASE_TABS_SEO[categoryParam]) {
      state.activeTab = categoryParam;
    } else {
      state.activeTab = 'all';
    }

    syncShowcaseTabButtons();
    renderShowcaseGrid();

    if (projectParam) {
      var found = false;
      for (var i = 0; i < CASE_STUDIES.length; i++) {
        if (CASE_STUDIES[i].id === projectParam) {
          found = true;
          break;
        }
      }
      if (found) {
        openDrawer(projectParam, true);
        return;
      }
    }

    if (state.selectedStudyId) {
      closeDrawer(true);
    } else {
      syncSeoMetadata();
    }
  }

  window.addEventListener('popstate', applyStateFromUrl);

  applyStateFromUrl();
})();
