import { media, type MediaItem } from "./media";

/**
 * Dubai landing pages, one per high-intent search ("video production Dubai",
 * "social media management Dubai", "digital marketing agency Dubai"), under
 * /dubai/[slug]. TCE is based in Dubai, so these pages carry the local detail
 * the UAE-wide service pages can't. Copy stays factual: no invented clients,
 * results, offices or permits.
 */
export type DubaiPage = {
  slug: string;
  /** Short name used in links, e.g. "Video production in Dubai". */
  name: string;
  h1: string;
  metaTitle: string;
  /** 160 characters or fewer. */
  metaDescription: string;
  serviceType: string;
  intro: string[];
  /** The UAE-wide service page whose "what's included" list this page shows. */
  includesFrom?: string;
  /** Or a set of service pages, shown as cards (for broad pages such as digital marketing). */
  services?: string[];
  /** Or this page's own "what's included" list (for pages with no matching service page). */
  includes?: { title: string; body: string }[];
  includesTitle?: string;
  /** Hide the client logo strip (pages for private work such as weddings). */
  hideClients?: boolean;
  why: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  image: MediaItem;
  showFilms?: boolean;
  /** Preselected service on the contact form. */
  enquire: string;
};

export const dubaiPages: DubaiPage[] = [
  {
    slug: "video-production",
    name: "Video production in Dubai",
    h1: "Video production company in Dubai",
    metaTitle: "Video Production Company in Dubai | Brand Films, Ads & Reels",
    metaDescription:
      "Dubai video production company for brand films, ads, product, corporate and event videos and reels. Concept to final edit. Get a quote on WhatsApp.",
    serviceType: "Video production",
    intro: [
      "The Creative Economy (TCE) is a video production company based in Dubai. We plan, shoot and edit brand films, commercials, product and food videos, corporate films, event coverage and reels for businesses across the city, from Downtown and Business Bay to Jumeirah, Dubai Marina and Al Quoz.",
      "Dubai audiences see a lot of polished content, so every film starts with what it has to do for the business. Then it gets the craft to match: a clear idea, considered lighting and an edit cut for where it will be watched.",
    ],
    includesFrom: "video-production",
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so briefs, recces and shoots happen in person." },
      { title: "Made for every screen", body: "Films are delivered in vertical 9:16 for Instagram Reels and TikTok, and in landscape for YouTube, websites and screens." },
      { title: "Studio, city or desert", body: "We plan each shoot around the look the brand needs, in a studio or on location across Dubai and the other emirates." },
      { title: "Production and marketing together", body: "TCE also runs social media and ads, so films are planned with the campaign in mind rather than handed over and forgotten." },
    ],
    faqs: [
      {
        q: "How much does video production cost in Dubai?",
        a: "It depends on the shoot days, crew, locations, talent and how many edits you need. TCE quotes each project after a short brief, so the budget matches what the film has to do. Share your goals and budget range through the contact form and we’ll suggest the right scope.",
      },
      {
        q: "How long does a video shoot take in Dubai?",
        a: "It depends on the project. Product and social shoots can often be done in a single day, while brand films and commercials need planning before the shoot and time for editing after. We share a timeline with every quote.",
      },
      { q: "Can you film on location around Dubai?", a: "Yes. We shoot in studios and on location across Dubai, from the city and the waterfront to the desert, as well as in the other six emirates." },
      { q: "Do you make corporate and event videos in Dubai?", a: "Yes. Company profiles, interviews, launches, activations and corporate events are all part of our video production service, with quick recap edits for social media." },
      { q: "Where can I see your work?", a: "Our films and photography are on the Work page of this site, and our latest projects are on Instagram at @tce.space." },
    ],
    image: media.cameraHands,
    showFilms: true,
    enquire: "visual-production",
  },
  {
    slug: "social-media-management",
    name: "Social media management in Dubai",
    h1: "Social media management agency in Dubai",
    metaTitle: "Social Media Management Agency in Dubai | Content & Reels",
    metaDescription:
      "Social media management in Dubai: content shot by our own team, reels, posting, page management and a monthly calendar. Get a quote on WhatsApp.",
    serviceType: "Social media management",
    intro: [
      "TCE is a social media management and marketing agency based in Dubai. We plan the content, shoot it ourselves, post it and look after your pages, so your brand shows up consistently without you building an in-house team.",
      "TCE started as a production company, so the photos, videos and reels on your pages are made by the same team that plans them, and they look like your brand rather than a template.",
    ],
    includesFrom: "social-media-management",
    why: [
      { title: "Content shot in Dubai", body: "Your venue, products and people, filmed and photographed in Dubai by our own team rather than stock or generic templates." },
      { title: "Organic first", body: "Content people want to watch and share, a recognisable look and a steady rhythm that builds an audience over time." },
      { title: "Ads when they help", body: "When paid promotion makes sense, our Meta ads team puts your best content in front of the right people in Dubai." },
      { title: "One team to talk to", body: "Strategy, production and posting sit with one team, and we meet clients in person in Dubai." },
    ],
    faqs: [
      {
        q: "How much does social media management cost in Dubai?",
        a: "It depends on the number of platforms, how much content you need each month and whether shoots are included. We quote after looking at your current pages and goals. Monthly support and one-off projects are both available.",
      },
      { q: "Which platforms do you manage?", a: "We focus on the platforms your customers use, most often Instagram, TikTok and Facebook, and recommend where to put your effort during planning." },
      { q: "Do you create the content as well?", a: "Yes. Photos, videos and reels are shot and edited by our team in Dubai, so every post is made for your brand." },
      { q: "Do you manage social media for Dubai restaurants and cafés?", a: "Yes. Food and beverage is one of the areas we work in most: menu and venue films, reels, page management and launch campaigns." },
      { q: "How do we get started?", a: "Send a short brief through the contact form, WhatsApp or Instagram. We’ll look at your pages and come back with a proposed plan." },
    ],
    image: media.socialMockup,
    enquire: "social-media-management",
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing in Dubai",
    h1: "Digital marketing agency in Dubai",
    metaTitle: "Digital Marketing Agency in Dubai | Meta Ads, Social & SEO",
    metaDescription:
      "Dubai digital marketing agency: Meta ads, social media, SEO and content strategy, with video and photo made in-house. Get a quote on WhatsApp.",
    serviceType: "Digital marketing",
    intro: [
      "TCE is a digital marketing agency based in Dubai. We plan and run the marketing that brings businesses enquiries, bookings and sales: Meta ads on Facebook and Instagram, social media, SEO, content strategy and marketing consulting.",
      "What makes TCE different is that the creative is made in-house. The same team that plans your campaign shoots the videos and photos it runs on, so strategy, content and results stay connected.",
    ],
    services: ["performance-marketing", "social-media-management", "seo", "content-strategy", "influencer-ugc-content", "marketing-strategy"],
    why: [
      { title: "Judged on results", body: "Campaigns are measured by what they bring the business, whether that’s enquiries, bookings, sales or footfall, and refined as results come in." },
      { title: "Creative made in-house", body: "Ad creative, reels and photography are produced by our own team, so campaigns aren’t held up waiting on another agency." },
      { title: "Targeted to Dubai", body: "Ads can target all of Dubai or the specific areas where your customers live and work, with budgets set per audience." },
      { title: "Based in Dubai", body: "We work in Dubai and meet clients at Dubai Founders HQ in 25hours Hotel One Central." },
    ],
    faqs: [
      {
        q: "What does a digital marketing agency in Dubai do?",
        a: "It plans and runs a business’s online marketing: paid ads, social media, search and content. TCE does all of these and produces the creative in-house, so one team covers the plan, the content and the results.",
      },
      { q: "Do you run Meta ads for Dubai businesses?", a: "Yes. We plan, build and manage Facebook and Instagram campaigns in Meta Ads Manager, including the creative, the audiences and ongoing optimisation." },
      { q: "Can you help us rank on Google in Dubai?", a: "Yes. Our SEO service covers technical fixes, on-page optimisation, local SEO and Google Business Profile, so people searching in Dubai can find you. No one can honestly guarantee first place, but we fix what holds a site back and report clearly on progress." },
      { q: "How much should we budget for digital marketing in Dubai?", a: "It depends on your goals, competition and timeline. We recommend a starting budget during planning, then adjust it once early results come in." },
      { q: "Do you offer marketing consulting without running the campaigns?", a: "Yes. We can set the strategy and support your in-house team, or take on the campaigns and content ourselves." },
    ],
    image: media.newspaperStreet,
    enquire: "growth-marketing",
  },
  {
    slug: "event-videography",
    name: "Event videography in Dubai",
    h1: "Event videography and photography in Dubai",
    metaTitle: "Event Videography & Photography in Dubai | Event Coverage",
    metaDescription:
      "Event videography and photography in Dubai: launches, conferences, activations and parties, with fast recap reels for social. Get a quote on WhatsApp.",
    serviceType: "Event videography",
    intro: [
      "TCE covers events across Dubai with video and photography: product launches, conferences, corporate events, brand activations, openings and private parties.",
      "We agree the key moments with you before the day, cover them on site, and deliver a recap film, social reels and edited photos you can share while the event is still being talked about.",
    ],
    includesTitle: "Event coverage in Dubai, start to finish.",
    includes: [
      { title: "Pre-event planning", body: "A run-of-show review and shot list, so the speeches, reveals and guests that matter are covered." },
      { title: "Event filming", body: "Camera operators on site to capture the atmosphere, speakers, interviews and key moments." },
      { title: "Event photography", body: "Edited photos of the venue, guests, speakers and brand details." },
      { title: "Recap film", body: "A short highlight film of the event for your website, YouTube or internal use." },
      { title: "Social reels", body: "Vertical 9:16 edits for Instagram Reels and TikTok, cut for quick posting." },
      { title: "Interviews and testimonials", body: "Short on-the-day interviews with hosts, speakers or guests, if you want them." },
    ],
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so planning happens in person." },
      { title: "Photo and video, one team", body: "The same crew can cover stills and film on the day, so you brief one team rather than two." },
      { title: "Made for where it will be used", body: "Files are delivered sized and edited for your website, social media, print or internal use." },
      { title: "Clear quotes", body: "Each project is quoted after a short brief, so you know the scope, timeline and deliverables before the shoot." },
    ],
    faqs: [
      { q: "How much does event coverage cost in Dubai?", a: "It depends on the event length, how many camera operators and photographers you need, and the edits required. We quote after a short brief." },
      { q: "How quickly do we get the photos and video?", a: "We agree delivery times in the quote. A first set of photos or a short social reel can usually be prioritised so you can post soon after the event." },
      { q: "Do you cover events outside Dubai?", a: "Yes. We work across all seven emirates." },
      { q: "How do we book?", a: "Send a short brief with the date, location and what you need through the contact form or WhatsApp on +971 50 776 2059. We’ll reply with questions and a quote." },
    ],
    image: media.cameraHands,
    hideClients: true,
    enquire: "visual-production",
  },
  {
    slug: "corporate-photography",
    name: "Corporate photography in Dubai",
    h1: "Corporate photography in Dubai",
    metaTitle: "Corporate Photography in Dubai | Headshots, Team & Office",
    metaDescription:
      "Corporate photography in Dubai: headshots, team photos, office and workplace shoots and business events, edited for web, LinkedIn and print. Get a quote.",
    serviceType: "Corporate photography",
    intro: [
      "TCE provides corporate photography for businesses in Dubai: professional headshots, team photos, office and workplace images, and coverage of corporate events.",
      "We plan the look with you first, so the photos are consistent across your website, LinkedIn, company profile and press, then shoot at your office or on location.",
    ],
    includesTitle: "Corporate photography, planned and delivered.",
    includes: [
      { title: "Headshots", body: "Consistent professional portraits of leadership and staff, shot at your office or on location." },
      { title: "Team photos", body: "Group and department photos that show the people behind the business." },
      { title: "Office and workplace", body: "Images of your space, your people at work and the details of your business." },
      { title: "Corporate events", body: "Photography of conferences, meetings, awards nights and company gatherings." },
      { title: "Retouching and delivery", body: "Edited, colour-matched files sized for web, LinkedIn and print." },
    ],
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so planning happens in person." },
      { title: "Photo and video, one team", body: "The same crew can cover stills and film on the day, so you brief one team rather than two." },
      { title: "Made for where it will be used", body: "Files are delivered sized and edited for your website, social media, print or internal use." },
      { title: "Clear quotes", body: "Each project is quoted after a short brief, so you know the scope, timeline and deliverables before the shoot." },
    ],
    faqs: [
      { q: "Can you shoot headshots at our office?", a: "Yes. We bring the lighting and backdrop to your office in Dubai, which keeps disruption to the working day low." },
      { q: "How much does corporate photography cost in Dubai?", a: "It depends on the number of people, locations and edited images. We quote after a short brief." },
      { q: "Can you also film a company video?", a: "Yes. TCE also produces corporate films and interviews, and can plan both on the same day." },
      { q: "How do we book?", a: "Send a short brief with the date, location and what you need through the contact form or WhatsApp on +971 50 776 2059. We’ll reply with questions and a quote." },
    ],
    image: media.studioSet,
    hideClients: true,
    enquire: "visual-production",
  },
  {
    slug: "product-photography",
    name: "Product photography in Dubai",
    h1: "Product photography in Dubai",
    metaTitle: "Product Photography in Dubai | E-commerce, Lifestyle & Food",
    metaDescription:
      "Product photography in Dubai for e-commerce, Amazon and noon listings, social media and ads: studio, lifestyle and food shots. Get a quote on WhatsApp.",
    serviceType: "Product photography",
    intro: [
      "TCE provides product photography for brands in Dubai: clean studio shots for online stores and marketplaces, lifestyle images for social media and ads, and food and drink photography.",
      "We plan every shoot around where the images will be used, so you get consistent, ready-to-upload files rather than a folder you still have to fix.",
    ],
    includesTitle: "Product photography for every channel.",
    includes: [
      { title: "E-commerce and marketplace", body: "Clean, consistent product shots on white or coloured backgrounds for your website, Amazon or noon." },
      { title: "Lifestyle", body: "Products styled and photographed in use, for social media, ads and campaigns." },
      { title: "Food and drink", body: "Menu and dish photography for restaurants, cafés and F&B brands." },
      { title: "Product video", body: "Short product videos and reels from the same shoot, if you need motion too." },
      { title: "Retouching", body: "Edited and colour-corrected files, sized for each platform." },
    ],
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so planning happens in person." },
      { title: "Photo and video, one team", body: "The same crew can cover stills and film on the day, so you brief one team rather than two." },
      { title: "Made for where it will be used", body: "Files are delivered sized and edited for your website, social media, print or internal use." },
      { title: "Clear quotes", body: "Each project is quoted after a short brief, so you know the scope, timeline and deliverables before the shoot." },
    ],
    faqs: [
      { q: "How much does product photography cost in Dubai?", a: "It depends on how many products, angles and styled scenes you need. We quote after a short brief." },
      { q: "Do we send the products to you?", a: "We agree it per project: we can collect or receive products, or shoot at your premises." },
      { q: "Can you shoot product videos too?", a: "Yes. TCE is also a video production company, so stills and short product films can come from one shoot." },
      { q: "How do we book?", a: "Send a short brief with the date, location and what you need through the contact form or WhatsApp on +971 50 776 2059. We’ll reply with questions and a quote." },
    ],
    image: media.bowl,
    hideClients: true,
    enquire: "visual-production",
  },
  {
    slug: "brand-commercial-video",
    name: "Brand and commercial video in Dubai",
    h1: "Brand film and commercial video production in Dubai",
    metaTitle: "Brand Film & Commercial Video Production in Dubai",
    metaDescription:
      "Brand films and commercials in Dubai: concept, script, shoot and edit for social ads, websites and screens. Made by TCE’s in-house team. Get a quote.",
    serviceType: "Commercial video production",
    intro: [
      "TCE makes brand films and commercials for businesses in Dubai, from the first idea and script to the shoot and final edit.",
      "Because TCE also runs social media and Meta ads, we plan each film with where it will run in mind, and cut versions for social ads, websites and screens.",
    ],
    includesTitle: "From idea to finished commercial.",
    includes: [
      { title: "Concept and script", body: "An idea built around what the film has to do for the business, with a script and storyboard." },
      { title: "Pre-production", body: "Locations, crew, talent, schedule and shot list, planned before the shoot." },
      { title: "Filming", body: "Studio or location shoots across Dubai and the UAE." },
      { title: "Editing and grading", body: "Edit, colour grade, sound and motion graphics." },
      { title: "Versions for every screen", body: "Vertical, square and landscape cut-downs for ads, social and web." },
    ],
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so planning happens in person." },
      { title: "Built for the campaign", body: "TCE also runs social media and ads, so films are made to perform where they will be shown." },
      { title: "Made for where it will be used", body: "Files are delivered sized and edited for your website, social media, print or internal use." },
      { title: "Clear quotes", body: "Each project is quoted after a short brief, so you know the scope, timeline and deliverables before the shoot." },
    ],
    faqs: [
      { q: "How much does a commercial cost to produce in Dubai?", a: "It depends on the idea, shoot days, crew, locations and talent. We quote after a short brief and can suggest a scope that fits your budget." },
      { q: "Can you also run the ads?", a: "Yes. TCE manages Meta ads on Facebook and Instagram, so the same team can make the film and run the campaign." },
      { q: "Where can I see your films?", a: "Our brand work is on the Work page of this site and on Instagram at @tce.space." },
      { q: "How do we book?", a: "Send a short brief with the date, location and what you need through the contact form or WhatsApp on +971 50 776 2059. We’ll reply with questions and a quote." },
    ],
    image: media.suvMotion,
    hideClients: true,
    enquire: "visual-production",
  },
  {
    slug: "wedding-videography-photography",
    name: "Wedding videography and photography in Dubai",
    h1: "Wedding videography and photography in Dubai",
    metaTitle: "Wedding Videographer & Photographer in Dubai",
    metaDescription:
      "Wedding videography and photography in Dubai: ceremony and reception coverage, highlight films, reels and edited photos. Get a quote on WhatsApp.",
    serviceType: "Wedding videography and photography",
    intro: [
      "TCE offers wedding videography and photography in Dubai, covering ceremonies, receptions, henna and mehndi nights, engagements and pre-wedding shoots.",
      "We meet you before the day to understand the timeline and the moments that matter, then cover them discreetly. We keep our wedding work private, so we don’t publish couples’ photos or films.",
    ],
    includesTitle: "Wedding coverage, from the first plan to the final film.",
    includes: [
      { title: "Planning call", body: "A walk through the timeline, venue and the moments and people you want covered." },
      { title: "Wedding videography", body: "Filming of the ceremony, speeches, first dance and celebrations." },
      { title: "Wedding photography", body: "Edited photos of the couple, family, guests and details." },
      { title: "Highlight film", body: "A short cinematic film of the day, plus longer edits on request." },
      { title: "Reels", body: "Vertical edits to share on Instagram and WhatsApp." },
      { title: "Engagement and pre-wedding", body: "Shoots on location around Dubai before the big day." },
    ],
    why: [
      { title: "Based in Dubai", body: "Our team works in Dubai and meets clients at Dubai Founders HQ in 25hours Hotel One Central, so planning happens in person." },
      { title: "Discreet and private", body: "We don’t publish clients’ wedding photos or films without permission." },
      { title: "Photo and video, one team", body: "The same crew can cover stills and film on the day, so you brief one team rather than two." },
      { title: "Clear quotes", body: "Each project is quoted after a short brief, so you know the scope, timeline and deliverables before the shoot." },
    ],
    faqs: [
      { q: "How much does a wedding videographer cost in Dubai?", a: "It depends on the hours of coverage, the number of photographers and videographers and the edits you want. We quote after a short call." },
      { q: "Can we see wedding samples?", a: "We keep clients’ wedding work private. Get in touch and we can talk you through how we cover a wedding and what you’ll receive." },
      { q: "Do you cover weddings outside Dubai?", a: "Yes, across the UAE." },
      { q: "How do we book?", a: "Send a short brief with the date, location and what you need through the contact form or WhatsApp on +971 50 776 2059. We’ll reply with questions and a quote." },
    ],
    image: media.editorialPrints,
    hideClients: true,
    enquire: "visual-production",
  },
];

export const getDubaiPage = (slug: string) => dubaiPages.find((p) => p.slug === slug);
/** The Dubai page for a UAE-wide service page, if there is one. */
export const dubaiPageFor = (serviceSlug: string) =>
  dubaiPages.find((p) => p.includesFrom === serviceSlug) ?? (["performance-marketing", "marketing-strategy"].includes(serviceSlug) ? getDubaiPage("digital-marketing") : undefined);
