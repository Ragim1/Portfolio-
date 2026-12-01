import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  Discipline,
  PORTFOLIO_CATEGORIES,
  SHOWCASE_FRAMES,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectShowcaseProps {
  onOpenCaseStudy: (caseStudyId: string) => void;
}

interface ShowcaseCardGallerySlide {
  src: string;
  alt: string;
  caption?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
}

interface ShowcaseCardItem {
  id: string;
  index: string;
  title: string;
  description: string;
  discipline: string;
  format: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
  gallery?: ShowcaseCardGallerySlide[];
  linkedCaseStudyId: string;
  externalUrl?: string;
}

type ShowcaseTabId =
  | 'all'
  | 'uiux-app'
  | 'branding-logo'
  | 'graphic-advertising';

const SHOWCASE_TABS: { id: ShowcaseTabId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'uiux-app', label: 'UI/UX & Application Design' },
  { id: 'branding-logo', label: 'Branding & Logo Design' },
  { id: 'graphic-advertising', label: 'Graphic Design & Advertising' },
];

export function ProjectShowcase({ onOpenCaseStudy }: ProjectShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxPhotoIndex, setLightboxPhotoIndex] = useState(0);
  const [cardPhotoIndices, setCardPhotoIndices] = useState<Record<string, number>>({});

  const activeItems: ShowcaseCardItem[] = useMemo(() => {
    const uiuxItems: ShowcaseCardItem[] = SHOWCASE_FRAMES.map((frame) => ({
      id: frame.id,
      index: frame.index,
      title: frame.title,
      description: frame.caption,
      discipline: frame.discipline,
      format: frame.format,
      image: frame.image,
      imageAlt: frame.imageAlt,
      imageFit: frame.imageFit,
      imageBgClass: frame.imageBgClass,
      linkedCaseStudyId: frame.linkedCaseStudyId,
      externalUrl: frame.externalUrl,
    }));

    const brandingCatItems =
      PORTFOLIO_CATEGORIES.find((c) => c.id === 'branding-media-platforms')
        ?.items ?? [];
    const graphicCatItems =
      PORTFOLIO_CATEGORIES.find((c) => c.id === 'graphic-media-production')
        ?.items ?? [];

    const logo = brandingCatItems.find((i) => i.id === 'logo-design');

    const brandingItems: ShowcaseCardItem[] = [
      {
        id: 'brand-eyewears-optical',
        index: '01',
        title: logo?.name ?? 'Eye Wears — Brand Identity & Logo Mockups',
        description:
          logo?.description ??
          'Optical eyewear brand identity, emblem construction, and clinic mockups',
        discipline: 'Branding & Logo Design',
        format: logo?.format ?? 'Brand Identity · Logo Mockups',
        image:
          logo?.previewImage ??
          '/src/assets/images/behance_eyewears_cover.jpg',
        imageAlt:
          logo?.imageAlt ??
          'Eye Wears optical brand identity logo and mockups',
        linkedCaseStudyId:
          logo?.linkedCaseStudyId ?? 'eyewears-optical-identity',
        externalUrl:
          'https://www.behance.net/gallery/239521921/Eye-Wears-Optical-Brand-Identity-Logo-Mockups',
      },
      {
        id: 'brand-lovely-travels',
        index: '02',
        title: 'Lovely Travels — Logo, Mockups & Visual Identity',
        description:
          'Aviation and travel brand identity with 3D office wall signage, wave pattern, and billboard mockups',
        discipline: 'Branding & Logo Design',
        format: 'Visual Identity · Logo & Mockups',
        image: '/src/assets/images/behance_lovely_thumb_max_808.jpg',
        imageAlt:
          'Lovely Travels outdoor billboard logo mockup and visual identity',
        linkedCaseStudyId: 'lovely-travels-identity',
        externalUrl:
          'https://www.behance.net/gallery/236243105/Lovely-Travels-Logo-Mockups-Visual-Identity',
      },
      {
        id: 'brand-drinks-logo',
        index: '03',
        title: 'Drinks.com.np — Beverage Brand Logo',
        description:
          'Custom brush script wordmark paired with red wine and cobalt cocktail glass emblems',
        discipline: 'Branding & Logo Design',
        format: 'Logo Design · Script & Emblem',
        image: '/src/assets/images/behance_logo_4.jpg',
        imageAlt:
          'Drinks.com.np red wine glass emblem and custom script logo',
        imageFit: 'contain',
        imageBgClass: 'bg-white p-4',
        linkedCaseStudyId: 'drinks-brand-logo',
        externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design',
      },
      {
        id: 'brand-bachak-studios',
        index: '04',
        title: 'Bachak Studios — Cultural Media Brand Identity',
        description:
          'Whirling magenta-to-indigo storytelling emblem ("Unwinding some Stories") and Kastha heritage mark',
        discipline: 'Branding & Logo Design',
        format: 'Logo Design · Cultural Emblem',
        image: '/src/assets/images/behance_logo_3.jpg',
        imageAlt:
          'Bachak Studios gradient spiral dancer emblem and wordmark',
        imageFit: 'contain',
        imageBgClass: 'bg-white p-4',
        linkedCaseStudyId: 'bachak-studios-logo',
        externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design',
      },
      {
        id: 'brand-kisimart-logo',
        index: '05',
        title: 'KisiMart — E-Commerce Marketplace Logo',
        description:
          'Symmetrical twin-elephant retail mascot carrying a shopping cart for local e-commerce',
        discipline: 'Branding & Logo Design',
        format: 'Logo Design · Retail Mascot',
        image: '/src/assets/images/behance_logo_6.jpg',
        imageAlt:
          'KisiMart twin slate elephants balancing a shopping cart logo',
        imageFit: 'contain',
        imageBgClass: 'bg-white p-4',
        linkedCaseStudyId: 'kisimart-brand-logo',
        externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design',
      },
      {
        id: 'brand-nibha-clothing',
        index: '06',
        title: 'Nibha Clothing — Fashion Apparel Brand Logo',
        description:
          'Minimalist draped silhouette forming a cursive N monogram on deep crimson',
        discipline: 'Branding & Logo Design',
        format: 'Logo Design · Fashion Monogram',
        image: '/src/assets/images/behance_logo_7.jpg',
        imageAlt:
          'Nibha Clothing white minimalist draped figure N-monogram on crimson background',
        imageFit: 'contain',
        imageBgClass: 'bg-[#A30000] p-4',
        linkedCaseStudyId: 'nibha-clothing-logo',
        externalUrl: 'https://www.behance.net/gallery/168537777/Logo-design',
      },
    ];

    const restaurantSocialItem: ShowcaseCardItem = {
      id: 'restaurant-social-media-posts',
      index: '01',
      title: 'Electric Pagoda — Restaurant Social Media Post Design',
      description:
        'Multi-creative hospitality social campaign covering signature menus, lunch deals, cocktails, garden ambiance, and live music',
      discipline: 'Graphic Design',
      format: 'Social Media Posts · 6 Creatives',
      image: '/src/assets/images/behance_restaurant_cover.jpg',
      imageAlt:
        'Electric Pagoda Bar & Cafe restaurant social media post campaign collection',
      imageFit: 'contain',
      imageBgClass: 'bg-[#09090B]',
      gallery: [
        {
          src: '/src/assets/images/behance_restaurant_cover.jpg',
          alt: 'Electric Pagoda Bar & Cafe social media campaign flatlay overview',
          caption: 'Campaign Overview — Electric Pagoda Bar & Cafe',
          imageFit: 'cover',
          imageBgClass: 'bg-white',
        },
        {
          src: '/src/assets/images/behance_restaurant_1.jpg',
          alt: 'Good food Good mood signature menu & cocktail social media post',
          caption: 'Good Food, Good Mood — Food & Cocktail Promo',
          imageFit: 'contain',
          imageBgClass: 'bg-white p-2',
        },
        {
          src: '/src/assets/images/behance_restaurant_2.jpg',
          alt: 'Lunch hour 15% discount culinary social media creative',
          caption: 'Lunch Hour — 15% Discount Dining Creative',
          imageFit: 'contain',
          imageBgClass: 'bg-[#161616] p-2',
        },
        {
          src: '/src/assets/images/behance_restaurant_3.jpg',
          alt: 'Happy hour 2:00pm to 6:00pm on cocktails orange splash promo post',
          caption: 'Happy Hour on Cocktails — 2:00pm–6:00pm',
          imageFit: 'contain',
          imageBgClass: 'bg-[#F5821F] p-2',
        },
        {
          src: '/src/assets/images/behance_restaurant_4.jpg',
          alt: 'Keep Calm Stay Chill hexagonal outdoor garden seating creative',
          caption: 'Keep Calm Stay Chill — Garden Ambiance',
          imageFit: 'contain',
          imageBgClass: 'bg-[#141414] p-2',
        },
        {
          src: '/src/assets/images/behance_restaurant_5.jpg',
          alt: 'Good Vibes Good Music live acoustic nights Wednesday and Friday post',
          caption: 'Good Vibes Good Music — Live Music Nights',
          imageFit: 'contain',
          imageBgClass: 'bg-[#4B2C5E] p-2',
        },
      ],
      linkedCaseStudyId: 'restaurant-social-media-posts',
      externalUrl:
        'https://www.behance.net/gallery/166218011/Restaurant-social-media-post-design',
    };

    const digitalSignageItem = graphicCatItems.find(
      (item) => item.id === 'digital-signage'
    );

    const graphicItems: ShowcaseCardItem[] = [
      restaurantSocialItem,
      {
        id: digitalSignageItem?.id ?? 'digital-signage',
        index: '02',
        title: digitalSignageItem?.name ?? 'Digital signage designs',
        description:
          digitalSignageItem?.description ??
          'Large-format display visuals and retail screen graphics',
        discipline: 'Graphic Design',
        format: digitalSignageItem?.format ?? 'Digital Signage · Retail Displays',
        image:
          digitalSignageItem?.previewImage ??
          '/src/assets/images/showcase_tvc_signage_1795685060877.jpg',
        imageAlt:
          digitalSignageItem?.imageAlt ??
          'Digital signage display visuals and studio posters',
        linkedCaseStudyId:
          digitalSignageItem?.linkedCaseStudyId ?? 'graphic-tvc-production',
      },
      {
        id: 'promotional-campaign',
        index: '03',
        title: 'Promotional Campaign',
        description:
          'Multi-brand advertising banners & social promos for Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
        discipline: 'Graphic Design',
        format: 'Promotional Campaign · 9 Creatives',
        image: '/src/assets/images/behance_cornitos_4.jpg',
        imageAlt:
          'Promotional Campaign creatives featuring Cornitos & Coolberg, Skinella, Admandu, and Mogu Mogu',
        imageFit: 'cover',
        imageBgClass: 'bg-[#121216]',
        gallery: [
          {
            src: '/src/assets/images/behance_cornitos_4.jpg',
            alt: 'Healthy Snack with Healthy Drink Cornitos and Coolberg banner',
            caption: 'Cornitos & Coolberg — Healthy Snack with Healthy Drink Banner',
            imageFit: 'cover',
            imageBgClass: 'bg-[#121216]',
          },
          {
            src: '/src/assets/images/behance_cornitos_2.jpg',
            alt: 'Exploring The Flavours of Mexico wide Cornitos banner',
            caption: 'Cornitos — Exploring The Flavours of Mexico Banner',
            imageFit: 'contain',
            imageBgClass: 'bg-[#09090B] p-2',
          },
          {
            src: '/src/assets/images/behance_cornitos_3.jpg',
            alt: 'Combo Offer 1 featuring Coolberg 6-pack and Cornitos',
            caption: 'Cornitos & Coolberg — Combo Offer 1 (Rs. 1,050)',
            imageFit: 'contain',
            imageBgClass: 'bg-[#121216] p-2',
          },
          {
            src: '/src/assets/images/behance_cornitos_5.jpg',
            alt: 'Combo Offer 3 family pack bundle with Coolberg merch',
            caption: 'Cornitos & Coolberg — Combo Offer 3 Family Pack',
            imageFit: 'contain',
            imageBgClass: 'bg-[#121216] p-2',
          },
          {
            src: '/src/assets/images/behance_cornitos_1.jpg',
            alt: 'Price Down up to 25% off Cornitos Pop n Crunch promo',
            caption: 'Cornitos Pop n Crunch — Price Down! Up to 25% Off',
            imageFit: 'contain',
            imageBgClass: 'bg-white p-2',
          },
          {
            src: '/src/assets/images/behance_skinella_1.jpg',
            alt: 'Skinella Feed Your Skin product banner with Mixed Grapes face wash, Kiwi scrub, and Pomegranate toner',
            caption: 'Skinella — Feed Your Skin Product & Brand Banner',
            imageFit: 'contain',
            imageBgClass: 'bg-[#09090B] p-2',
          },
          {
            src: '/src/assets/images/behance_bikesale_1.jpg',
            alt: 'Need a Bike? Admandu motorcycle classifieds social post',
            caption: 'Admandu — Need a Bike? Classifieds Social Ad',
            imageFit: 'contain',
            imageBgClass: 'bg-[#09090B] p-2',
          },
          {
            src: '/src/assets/images/behance_bikesale_2.jpg',
            alt: 'Need a car? Admandu car classifieds social post',
            caption: 'Admandu — Need a Car? Classifieds Social Ad',
            imageFit: 'contain',
            imageBgClass: 'bg-[#09090B] p-2',
          },
          {
            src: '/src/assets/images/behance_mogumogu_1.jpg',
            alt: 'Mogu Mogu You Gotta Chew 11-flavour product banner on icy sky-blue backdrop',
            caption: 'Mogu Mogu — 11-Flavour Product Lineup Banner',
            imageFit: 'contain',
            imageBgClass: 'bg-[#09090B] p-2',
          },
        ],
        linkedCaseStudyId: 'promotional-campaign',
        externalUrl:
          'https://www.behance.net/gallery/166217441/CORNITOS-COOLBERG-Promotional-Campaign',
      },
    ];

    if (activeTab === 'uiux-app') return uiuxItems;
    if (activeTab === 'branding-logo') return brandingItems;
    if (activeTab === 'graphic-advertising') return graphicItems;

    const combined = [
      ...uiuxItems,
      ...brandingItems,
      ...graphicItems,
    ];

    return combined.map((item, idx) => ({
      ...item,
      index: String(idx + 1).padStart(2, '0'),
    }));
  }, [activeTab]);

  const activeLightboxItem =
    lightboxIndex !== null ? activeItems[lightboxIndex] ?? null : null;

  const activeLightboxGallery =
    activeLightboxItem?.gallery && activeLightboxItem.gallery.length > 0
      ? activeLightboxItem.gallery
      : activeLightboxItem
        ? [{ src: activeLightboxItem.image, alt: activeLightboxItem.imageAlt }]
        : [];

  const activeLightboxSlide =
    activeLightboxGallery[lightboxPhotoIndex] ?? activeLightboxGallery[0] ?? null;

  const openLightboxForCard = (idx: number, photoIdx = 0) => {
    setLightboxIndex(idx);
    setLightboxPhotoIndex(photoIdx);
  };

  const handleStepCardPhoto = (
    itemId: string,
    total: number,
    direction: 'prev' | 'next'
  ) => {
    if (total <= 1) return;
    setCardPhotoIndices((prev) => {
      const current = prev[itemId] ?? 0;
      const next =
        direction === 'next'
          ? (current + 1) % total
          : (current - 1 + total) % total;
      return { ...prev, [itemId]: next };
    });
  };

  const handleSetCardPhoto = (itemId: string, photoIdx: number) => {
    setCardPhotoIndices((prev) => ({ ...prev, [itemId]: photoIdx }));
  };

  const handleStepLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null || activeItems.length === 0) return;
    setLightboxIndex(
      direction === 'next'
        ? (lightboxIndex + 1) % activeItems.length
        : (lightboxIndex - 1 + activeItems.length) % activeItems.length
    );
    setLightboxPhotoIndex(0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        if (activeLightboxGallery.length > 1) {
          setLightboxPhotoIndex((prev) =>
            (prev - 1 + activeLightboxGallery.length) % activeLightboxGallery.length
          );
        } else {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + activeItems.length) % activeItems.length
          );
          setLightboxPhotoIndex(0);
        }
      } else if (event.key === 'ArrowRight') {
        if (activeLightboxGallery.length > 1) {
          setLightboxPhotoIndex((prev) =>
            (prev + 1) % activeLightboxGallery.length
          );
        } else {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % activeItems.length
          );
          setLightboxPhotoIndex(0);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, activeItems.length, activeLightboxGallery.length]);

  return (
    <section
      id="showcase"
      className="border-t border-[#242429] bg-[#070709]"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        {/* Showcase Header & Category Filter Strip */}
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-medium text-[#F2B705]">
              Project Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl text-balance">
              Project
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Selected work
            </p>
          </div>

          {/* Centered Category Filter Buttons */}
          <div className="max-w-full">
            <div
              role="tablist"
              aria-label="Filter showcase by category"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#242429] bg-[#0D0D10] p-1"
            >
              {SHOWCASE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${
                      isActive
                        ? 'bg-[#18181D] text-[#F2B705]'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pure Visual Showcase Grid (2 Rows on Desktop) */}
        <div
          role="list"
          aria-label="Project visual showcase"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeItems.map((item, idx) => {
            const gallery = item.gallery;
            const hasMultiPhoto = Boolean(gallery && gallery.length > 1);
            const currentPhotoIdx = hasMultiPhoto
              ? (cardPhotoIndices[item.id] ?? 0) % gallery!.length
              : 0;
            const activeSlide = hasMultiPhoto ? gallery![currentPhotoIdx] : null;
            const currentImage = activeSlide?.src ?? item.image;
            const currentAlt = activeSlide?.alt ?? item.imageAlt;
            const currentFit = activeSlide?.imageFit ?? item.imageFit;
            const currentBgClass =
              activeSlide?.imageBgClass ?? item.imageBgClass ?? 'bg-[#121216]';

            return (
              <article
                key={item.id}
                role="listitem"
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#242429] bg-[#0D0D10] transition-colors duration-200 hover:border-[#3F3F46]"
              >
                <div>
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${currentBgClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => openLightboxForCard(idx, currentPhotoIdx)}
                      aria-label={`Inspect ${item.title} in fullscreen`}
                      className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2B705] cursor-pointer"
                    >
                      <ResilientImage
                        src={currentImage}
                        alt={currentAlt}
                        fallbackTitle={item.title}
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                          currentFit === 'contain'
                            ? 'object-contain'
                            : 'object-cover'
                        }`}
                      />
                    </button>

                    {hasMultiPhoto && gallery && (
                      <>
                        <div className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/15 bg-[#070709]/85 px-2 py-1 font-mono text-[11px] tabular-nums text-[#F4F4F5] backdrop-blur-md">
                          {currentPhotoIdx + 1} / {gallery.length}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStepCardPhoto(item.id, gallery.length, 'prev');
                          }}
                          aria-label={`Previous photo for ${item.title}`}
                          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#070709]/80 text-[#F4F4F5] backdrop-blur-md transition-all hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStepCardPhoto(item.id, gallery.length, 'next');
                          }}
                          aria-label={`Next photo for ${item.title}`}
                          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#070709]/80 text-[#F4F4F5] backdrop-blur-md transition-all hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <div
                          className="absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5"
                          role="group"
                          aria-label={`Select photo for ${item.title}`}
                        >
                          {gallery.map((slide, sIdx) => {
                            const isCurrent = sIdx === currentPhotoIdx;
                            return (
                              <button
                                key={slide.src}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSetCardPhoto(item.id, sIdx);
                                }}
                                aria-label={`Show photo ${sIdx + 1} of ${gallery.length}`}
                                aria-pressed={isCurrent}
                                className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                                  isCurrent
                                    ? 'w-5 bg-[#F2B705]'
                                    : 'w-2 bg-white/55 hover:bg-white'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => openLightboxForCard(idx, currentPhotoIdx)}
                      aria-label={`Fullscreen view of ${item.title}`}
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#070709]/80 text-[#F4F4F5] backdrop-blur-md opacity-90 transition-all hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="p-5 pb-4">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#A1A1AA]">
                      <span className="font-mono tabular-nums text-[#F2B705]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.format}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F4F4F5] transition-colors group-hover:text-[#F2B705]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {activeSlide?.caption ?? item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#242429] px-5 py-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => openLightboxForCard(idx, currentPhotoIdx)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{hasMultiPhoto ? 'Multi-Photo View' : 'Preview'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(item.linkedCaseStudyId)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F2B705] transition-colors hover:text-[#FACC15] cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#050507]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${activeLightboxItem.title}`}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#242429] px-6 py-4 md:px-10">
            <div className="flex min-w-0 items-center gap-3 text-xs text-[#A1A1AA]">
              <span className="font-mono tabular-nums text-[#F2B705]">
                {activeLightboxItem.index}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate font-medium text-[#F4F4F5]">
                {activeLightboxItem.title}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">
                {activeLightboxItem.format}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen lightbox"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 hover:border-[#3F3F46] hover:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 flex-col items-center justify-center gap-4 overflow-hidden p-4 sm:p-8">
            <div className="relative flex min-h-0 flex-1 w-full items-center justify-center">
              <img
                src={activeLightboxSlide?.src ?? activeLightboxItem.image}
                alt={activeLightboxSlide?.alt ?? activeLightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full rounded-xl border border-[#242429] object-contain shadow-2xl"
              />

              {activeLightboxGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhotoIndex(
                        (lightboxPhotoIndex - 1 + activeLightboxGallery.length) %
                          activeLightboxGallery.length
                      )
                    }
                    aria-label="Previous project photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121216]/90 text-[#F4F4F5] hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhotoIndex(
                        (lightboxPhotoIndex + 1) % activeLightboxGallery.length
                      )
                    }
                    aria-label="Next project photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121216]/90 text-[#F4F4F5] hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {activeLightboxGallery.length > 1 && (
              <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1">
                {activeLightboxGallery.map((slide, sIdx) => {
                  const isCurrent = sIdx === lightboxPhotoIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setLightboxPhotoIndex(sIdx)}
                      aria-label={`Select photo ${sIdx + 1}: ${slide.caption ?? slide.alt}`}
                      aria-pressed={isCurrent}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#F2B705] ring-1 ring-[#F2B705]'
                          : 'border-[#242429] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242429] px-6 py-4 md:px-10">
            <p className="max-w-2xl text-xs text-[#A1A1AA]">
              {activeLightboxGallery.length > 1 && (
                <span className="mr-2 font-mono tabular-nums text-[#F2B705]">
                  Photo {lightboxPhotoIndex + 1}/{activeLightboxGallery.length} ·
                </span>
              )}
              {activeLightboxSlide?.caption ?? activeLightboxItem.description}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {activeLightboxItem.externalUrl && (
                <a
                  href={activeLightboxItem.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap hover:border-[#F2B705] hover:text-[#F2B705]"
                >
                  <span>View on Behance</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  const id = activeLightboxItem.linkedCaseStudyId;
                  setLightboxIndex(null);
                  onOpenCaseStudy(id);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 text-xs font-semibold text-[#070709] whitespace-nowrap hover:bg-[#FACC15] cursor-pointer"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStepLightbox('prev')}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap hover:border-[#3F3F46] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => handleStepLightbox('next')}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap hover:border-[#3F3F46] cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
