/**
 * Static fallback content — a 1:1 mirror of supabase/migrations/0002_seed.sql.
 *
 * Purpose: the public site renders fully WITHOUT a Supabase connection, so the
 * UI can be previewed immediately and so production never shows an empty page
 * if the database is briefly unreachable. Once Supabase is configured and
 * seeded, live data takes precedence (see src/lib/data.ts).
 */
import type {
  Program,
  GalleryAlbum,
  GalleryImage,
  EventItem,
  NewsArticle,
  Newsletter,
  VolunteerOpportunity,
  SiteSettings,
} from "@/lib/types";

const now = "2024-10-01T00:00:00.000Z";

export const fallbackSettings: SiteSettings = {
  hero: {
    badge: "Welcome to Shehjaar Homes",
    title: "A loving home for our senior citizens",
    subtitle:
      "Join us in our mission to provide care, support, and a loving home for senior citizens across India.",
    primary_cta_label: "Get Involved",
    primary_cta_href: "/volunteer",
    secondary_cta_label: "Learn More",
    secondary_cta_href: "/about",
    images: ["/images/center-1.png", "/images/center-2.png"],
  },
  mission: {
    statement:
      "Shehjaar Homes operates with the single-minded focus of empowering the elderly in India — through best practices, modern technology and timeless values.",
    help_heading: "We are here to help elderly in need",
    help_body:
      'Shehjaar Homes for Senior Citizens is a Section 8 "Not-for-Profit" Company since Jan 2005, presently registered in Haridwar, Uttarakhand, with four Senior Centres operating in Haridwar, Pune, Bhubaneshwar and Faridabad.',
  },
  about: {
    description:
      'Shehjaar Homes for Senior Citizens is a Section 8 "Not-for-Profit" Company, registered in Pune in January 2005 under the Companies Act. It operates with the single-minded focus of empowering the elderly in India, working for the care and welfare of senior citizens across the country. "Shehjaar" (Sheetal Chhaya) signifies the cool shade under a big tree. The Company is run by a professional Board of Directors and has been granted income-tax exemption under Section 80G.',
    vision:
      "A society where every senior citizen lives with dignity, purpose and joy — supported by community, free from isolation, and with easy access to the care they need.",
    mission:
      "To be involved in all initiatives leading to improvement of quality of life of senior citizens through awareness generation and an enabled society — leading to protective and productive lives with easy access to opportunities and required support services.",
    values: [
      { title: "Compassion", body: "We treat every elder with warmth, patience and respect." },
      { title: "Dignity", body: "We protect the dignity and independence of every member." },
      { title: "Community", body: "We bring the elderly together so no one ages alone." },
      { title: "Integrity", body: "A professional board and Section 80G transparency." },
    ],
  },
  contact: {
    org_name: "Shehjaar Homes for Senior Citizens",
    address: "A-55 Shivalik Nagar, Haridwar 249403, Uttarakhand",
    email: "shehjaarhomes@gmail.com",
    email_secondary: "",
    phone: "+91 97600 02072",
    phone_secondary: "+91 97590 08400",
  },
  social: {
    facebook: "https://www.facebook.com/uttranpyaarisi/",
    twitter: "",
    instagram: "https://www.instagram.com/invites/contact/?i=5yh4rzwd49r9&utm_content=gfw0lwm",
    linkedin: "",
    youtube: "https://www.youtube.com/channel/UCEVWWWt2dvc8mJL4jtO06Ag",
  },
  leadership: {
    patron: "Dr. N L Zutshi",
    directors: ["Dr. A P Das", "Mr. M K Raina", "Mr. Sarvesh Gupta", "Mr. Suresh Palgay", "Mrs. Vishakha Bhatt"],
  },
};

const ts = { created_at: now, updated_at: now };

export const fallbackPrograms: Program[] = [
  { id: "p1", title: "Healthcare Access", slug: "healthcare-access", summary: "Essential medical care, medicines and health education for our members.", description: "Delivering essential medical care, medicines, and health education to the elderly we serve.", icon: "heart-pulse", cover_url: null, sort_order: 1, status: "published", published_at: now, ...ts },
  { id: "p2", title: "Nutritious Meals", slug: "nutritious-meals", summary: "Healthy, delicious meals every day.", description: "Providing healthy and delicious meals for all our members every day.", icon: "utensils", cover_url: null, sort_order: 2, status: "published", published_at: now, ...ts },
  { id: "p3", title: "Recreational Activities", slug: "recreational-activities", summary: "Engaging activities for active, happy ageing.", description: 'Computer Awareness, "Kuchh Bhi Boliye", music, Geeta classes and festival celebrations keep members active and happy.', icon: "gamepad-2", cover_url: null, sort_order: 3, status: "published", published_at: now, ...ts },
  { id: "p4", title: "Companionship", slug: "companionship", summary: "Regular social interaction so no one is lonely.", description: "Ensuring our members never feel lonely with regular social interaction and care.", icon: "users", cover_url: null, sort_order: 4, status: "published", published_at: now, ...ts },
];

export const fallbackAlbums: GalleryAlbum[] = [
  { id: "a1", title: "Our Centres", slug: "our-centres", description: "Moments from our senior centres across India.", cover_url: "/images/center-1.png", sort_order: 1, status: "published", ...ts },
];

export const fallbackImages: GalleryImage[] = [
  { id: "i1", album_id: "a1", image_url: "/images/center-1.png", storage_path: null, caption: "A home for senior citizens", alt_text: "Shehjaar Homes centre", sort_order: 1, created_at: now },
  { id: "i2", album_id: "a1", image_url: "/images/center-2.png", storage_path: null, caption: "National Conference at Haridwar", alt_text: "Shehjaar Homes event", sort_order: 2, created_at: now },
];

/** National Conferences on Ageing held at Haridwar (migrated from the live Conference/Event pages). Newest-first. */
export const fallbackEvents: EventItem[] = [
  /* ---- Featured Events (official / large-scale) ---- */
  { id: "e4", title: "4th Shehjaar National Conference", slug: "national-conference-2026", summary: 'Theme: "Healthy Ageing: Challenges and Opportunities – Our Role & Responsibilities".', body: '<p>The 4th Shehjaar National Conference will be held on <strong>20th January 2026</strong> at Hotel Gardenia, Haridwar, on the theme <em>"Healthy Ageing: Challenges and Opportunities – Our Role &amp; Responsibilities"</em>. The day-long event features expert addresses on ageing, followed by an evening of cultural programming by local and Prayagraj artists led by Sri Rahul Arora and Dr. P K Sinha.</p>', location: "Hotel Gardenia, Haridwar, Uttarakhand", starts_at: "2026-01-20T09:00:00.000Z", ends_at: "2026-01-20T21:00:00.000Z", cover_url: "/images/center-2.png", event_type: "featured", status: "published", published_at: "2026-01-20T00:00:00.000Z", created_at: "2026-01-20T00:00:00.000Z", updated_at: "2026-01-20T00:00:00.000Z" },
  { id: "e3", title: "National Conference — Ageing: A National Challenge, Our Responsibility", slug: "national-conference-2024", summary: "Held on the International Day for Senior Citizens, with conference report, resolution and souvenir.", body: '<p>On <strong>1st October 2024</strong>, the International Day for Senior Citizens, Shehjaar Homes held its National Conference at Haridwar on the theme <em>"Ageing A National Challenge — Our Responsibility"</em>. The conference produced a published report, a conference resolution and a commemorative souvenir book, and was documented in an extensive photo gallery.</p>', location: "Haridwar, Uttarakhand", starts_at: "2024-10-01T10:00:00.000Z", ends_at: "2024-10-01T17:00:00.000Z", cover_url: "/images/center-2.png", event_type: "featured", status: "published", published_at: "2024-10-01T00:00:00.000Z", created_at: "2024-10-01T00:00:00.000Z", updated_at: "2024-10-01T00:00:00.000Z" },
  { id: "e2", title: "National Conference — Ageing: A National Challenge & Our Initiatives", slug: "national-conference-2023", summary: "Two-day annual conference at Haridwar on ageing and senior care.", body: '<p>The Shehjaar Annual Conference was held on <strong>11th–12th October 2023</strong> at Haridwar on the theme <em>"Ageing A National Challenge &amp; Our Initiatives"</em>. The proceedings brought together senior-citizen leaders and members from across the country and were documented in a photo gallery.</p>', location: "Haridwar, Uttarakhand", starts_at: "2023-10-11T10:00:00.000Z", ends_at: "2023-10-12T17:00:00.000Z", cover_url: "/images/center-2.png", event_type: "featured", status: "published", published_at: "2023-10-11T00:00:00.000Z", created_at: "2023-10-11T00:00:00.000Z", updated_at: "2023-10-11T00:00:00.000Z" },
  { id: "e1", title: "Conference on Ageing & Senior Care", slug: "conference-2019", summary: 'Theme: "Ageing & Senior Care — A Collective National Responsibility".', body: '<p>The Senior Citizen Forum and Shehjaar Homes Haridwar held a Conference on Ageing &amp; Senior Care on <strong>12th–13th October 2019</strong> at Haridwar, on the theme <em>"Ageing &amp; Senior Care — A Collective National Responsibility"</em>. The conference was documented in a photo gallery of the proceedings.</p>', location: "Haridwar, Uttarakhand", starts_at: "2019-10-12T10:00:00.000Z", ends_at: "2019-10-13T17:00:00.000Z", cover_url: "/images/center-2.png", event_type: "featured", status: "published", published_at: "2019-10-12T00:00:00.000Z", created_at: "2019-10-12T00:00:00.000Z", updated_at: "2019-10-12T00:00:00.000Z" },

  /* ---- Regular Activities (community / recurring) ---- */
  { id: "e5", title: "Weekly Yoga & Meditation Session", slug: "weekly-yoga-meditation", summary: "Gentle yoga and guided meditation for mobility and inner peace.", body: '<p>Every <strong>Monday and Thursday</strong>, our centres host a guided yoga and meditation session led by trained instructors. The sessions are designed for seniors of all fitness levels, focusing on gentle stretches, breathing exercises and mindfulness meditation. Members report better sleep, improved balance and a greater sense of calm.</p>', location: "All Shehjaar Centres", starts_at: "2026-06-16T07:00:00.000Z", ends_at: "2026-06-16T08:00:00.000Z", cover_url: "/images/center-1.png", event_type: "regular", status: "published", published_at: now, created_at: now, updated_at: now },
  { id: "e6", title: "Music & Cultural Hour", slug: "music-cultural-hour", summary: "Community singing, bhajans and light cultural performances every week.", body: '<p>Every <strong>Wednesday afternoon</strong>, members gather for an hour of music — from devotional bhajans to film classics. Instruments are available, and guest artists frequently join from the community. The sessions are a highlight of the week, fostering joy and social connection.</p>', location: "Haridwar & Faridabad Centres", starts_at: "2026-06-18T14:00:00.000Z", ends_at: "2026-06-18T15:00:00.000Z", cover_url: "/images/center-1.png", event_type: "regular", status: "published", published_at: now, created_at: now, updated_at: now },
  { id: "e7", title: "Health Awareness Camp", slug: "health-awareness-camp", summary: "Monthly health check-ups, talks by doctors and wellness guidance.", body: '<p>On the <strong>first Saturday of every month</strong>, Shehjaar Homes organises a Health Awareness Camp in collaboration with local hospitals. The camp includes free blood-pressure and blood-sugar screening, eye check-ups, and an informative talk by a visiting physician on topics such as diabetes management, heart health and nutrition for seniors.</p>', location: "Haridwar Centre", starts_at: "2026-07-05T09:30:00.000Z", ends_at: "2026-07-05T12:30:00.000Z", cover_url: "/images/center-1.png", event_type: "regular", status: "published", published_at: now, created_at: now, updated_at: now },
  { id: "e8", title: "Computer Awareness Workshop", slug: "computer-awareness-workshop", summary: "Helping seniors use smartphones, the internet and digital services.", body: '<p>Every <strong>Friday morning</strong>, volunteers conduct a hands-on Computer Awareness Workshop for interested members. Topics rotate weekly — from using WhatsApp and video calls to online banking, booking appointments and browsing health information. The workshops empower seniors to stay connected with family and access government services independently.</p>', location: "Haridwar & Pune Centres", starts_at: "2026-06-20T10:00:00.000Z", ends_at: "2026-06-20T11:30:00.000Z", cover_url: "/images/center-1.png", event_type: "regular", status: "published", published_at: now, created_at: now, updated_at: now },
];

export const fallbackNews: NewsArticle[] = [
  { id: "n1", title: "Shehjaar Sewa Sammaan awarded on International Day for Senior Citizens", slug: "shehjaar-sewa-sammaan-2024", excerpt: "Mr Hargovind Sharma honoured for providing space for our Faridabad centre.", body: "<p>A young entrepreneur, Mr Hargovind Sharma, was so impressed by our Haridwar initiative that he provided the ground floor of his newly built house in Green Fields, Faridabad, for the use of senior members. On 1st October 2024, the International Day for Senior Citizens, Shehjaar Homes awarded him the <strong>Shehjaar Sewa Sammaan</strong>.</p>", cover_url: null, author_id: null, status: "published", published_at: now, ...ts },
];

/** Shehjaar quarterly newsletters (migrated from the live Event/newsletter archive).
 *  Newest-first — the public archive preserves this array order. issue_number is
 *  chronological (Aug 2023 = 1 … Feb 2026 = 11). PDFs link to the live wp-content store. */
export const fallbackNewsletters: Newsletter[] = [
  { id: "nl11", title: "Shehjaar Newsletter — February 2026", slug: "feb-2026", issue_number: 11, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The February 2026 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2026/02/Shehjaar-Newsletter-Feb-2026-FINAL-A.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2026-02-01T00:00:00.000Z", created_at: "2026-02-01T00:00:00.000Z", updated_at: "2026-02-01T00:00:00.000Z" },
  { id: "nl10", title: "Shehjaar Newsletter — November 2025", slug: "nov-2025", issue_number: 10, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The November 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2025/11/Shehjaar-Newsletter-NOV-25-.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2025-11-01T00:00:00.000Z", created_at: "2025-11-01T00:00:00.000Z", updated_at: "2025-11-01T00:00:00.000Z" },
  { id: "nl9", title: "Shehjaar Newsletter — August 2025", slug: "aug-2025", issue_number: 9, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The August 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2025/09/SHEHJAAR-NEWSLETTER-AUG-2025.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2025-08-01T00:00:00.000Z", created_at: "2025-08-01T00:00:00.000Z", updated_at: "2025-08-01T00:00:00.000Z" },
  { id: "nl8", title: "Shehjaar Newsletter — May 2025", slug: "may-2025", issue_number: 8, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The May 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2025/06/Shehjaar-Newsletter-May25.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2025-05-01T00:00:00.000Z", created_at: "2025-05-01T00:00:00.000Z", updated_at: "2025-05-01T00:00:00.000Z" },
  { id: "nl7", title: "Shehjaar Newsletter — February 2025", slug: "feb-2025", issue_number: 7, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The February 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2025/03/Shehjaar-Newsletter-feb2025.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2025-02-01T00:00:00.000Z", created_at: "2025-02-01T00:00:00.000Z", updated_at: "2025-02-01T00:00:00.000Z" },
  { id: "nl6", title: "Shehjaar Newsletter — November 2024", slug: "nov-2024", issue_number: 6, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The November 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2024/12/SHEHJAAR-NEWSLETTER-NOV-2024.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2024-11-01T00:00:00.000Z", created_at: "2024-11-01T00:00:00.000Z", updated_at: "2024-11-01T00:00:00.000Z" },
  { id: "nl5", title: "Shehjaar Newsletter — August 2024", slug: "aug-2024", issue_number: 5, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The August 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2024/10/SHEHJAAR-NEWSLETTER-AUG-2024.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2024-08-01T00:00:00.000Z", created_at: "2024-08-01T00:00:00.000Z", updated_at: "2024-08-01T00:00:00.000Z" },
  { id: "nl4", title: "Shehjaar Newsletter — May 2024", slug: "may-2024", issue_number: 4, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The May 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2024/06/Shehjaar-Newsletter-May-2024.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2024-05-01T00:00:00.000Z", created_at: "2024-05-01T00:00:00.000Z", updated_at: "2024-05-01T00:00:00.000Z" },
  { id: "nl3", title: "Shehjaar Newsletter — February 2024", slug: "feb-2024", issue_number: 3, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The February 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2024/02/Shehjaar_Newsletter-_February_2024.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2024-02-01T00:00:00.000Z", created_at: "2024-02-01T00:00:00.000Z", updated_at: "2024-02-01T00:00:00.000Z" },
  { id: "nl2", title: "Shehjaar Newsletter — November 2023", slug: "nov-2023", issue_number: 2, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The November 2023 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2023/11/Shehjaar-Newsletter-NOVEMBER-2023.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2023-11-01T00:00:00.000Z", created_at: "2023-11-01T00:00:00.000Z", updated_at: "2023-11-01T00:00:00.000Z" },
  { id: "nl1", title: "Shehjaar Newsletter — August 2023", slug: "aug-2023", issue_number: 1, summary: "Quarterly news, events and member highlights from across our Senior Centres.", body: "<p>The August 2023 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>", pdf_url: "https://shehjaarhomes.in/wp-content/uploads/2023/07/Shehjaar-newsletter-August-2023.pdf", pdf_path: null, cover_url: null, status: "published", published_at: "2023-08-01T00:00:00.000Z", created_at: "2023-08-01T00:00:00.000Z", updated_at: "2023-08-01T00:00:00.000Z" },
];

export const fallbackVolunteer: VolunteerOpportunity[] = [
  { id: "v1", title: "Volunteer with us", slug: "volunteer-with-us", description: "Join our team and make an impact directly with the elderly at our centres.", location: null, commitment: "Flexible", is_open: true, sort_order: 1, status: "published", ...ts },
  { id: "v2", title: "Partner with us", slug: "partner-with-us", description: "Collaborate with Shehjaar Homes for greater social impact.", location: null, commitment: "Ongoing", is_open: true, sort_order: 2, status: "published", ...ts },
];

/** Ageing-concern statistics (migrated from impact.html). */
export const ageingStats = [
  { number: "150M", sub: "(11.5%)", label: "Elderly population in India" },
  { number: "11M", sub: "", label: "Above 80 years" },
  { number: "70%", sub: "", label: "In rural areas" },
  { number: "33%", sub: "", label: "Below poverty line" },
];
