// Definitive public route map — SRSS Digital Hub Website Architecture v3.0.
// Every public URL appears here exactly once. Navigation, breadcrumbs, search, redirects and SITEMAP.md
// all derive from this file, so a page is added or moved in one place.
//
// status "page":    the URL renders its own page.
// editable:         "append" adds school-published CMS content below the page; `true` promotes a section.
// owner:            who keeps the content accurate (hub roles); Leadership approves anything published.

export const SITE = [
  { path: "/", label: "Home", page: "home", status: "page", owner: "Content editor", summary: "Introducing Sekolah Rendah Sathya Sai and where to go next." },

  // 01 About — who we are
  { path: "/about", label: "About", page: "about", status: "page", owner: "Leadership", summary: "Our identity, key school facts (WDA0001, hours, levels, location), philosophy and people." },
  { path: "/about/our-story", label: "Our Story", parent: "/about", page: "aboutStory", status: "page", editable: "append", owner: "Leadership", summary: "How SRSS began in 2002, our Malaysian identity, and our enduring Pure Life Society partnership." },
  { path: "/about/vision-mission", label: "Vision, Mission & Inspiration", parent: "/about", page: "aboutPurpose", status: "page", editable: "append", owner: "Leadership", summary: "Our vision, mission, inspiration from Sathya Sai Baba and the worldwide Sathya Sai Schools network." },
  { path: "/about/sai-educare", label: "Sai Educare & Human Excellence", parent: "/about", page: "aboutEducare", status: "page", editable: "append", owner: "Leadership", summary: "Education vs. Educare, the five human values, Head–Heart–Hands, integral education and our nine methodologies." },
  { path: "/about/people", label: "Leadership, Educators & Governance", parent: "/about", page: "aboutPeople", status: "page", editable: "append", owner: "Leadership", summary: "Organisation chart, SSIOM, Board of Governors, Principal, senior leadership, teachers, support staff, volunteers and PTA." },
  { path: "/about/voices", label: "Community Voices", parent: "/about", page: "voices", status: "page", editable: "append", owner: "Leadership", summary: "Principal’s welcome, reflections from educators and alumni, and voices from across our school community." },

  // 02 Learning — how we educate
  { path: "/learning", label: "Learning", page: "learning", status: "page", editable: "append", owner: "Academic coordinator", summary: "KP2027 & KSSR curriculum, subjects, Dual Language Programme, assessment and school hours." },
  { path: "/learning/methodologies", label: "Values & Methodologies", parent: "/learning", page: "learningMethodologies", status: "page", editable: "append", owner: "Academic coordinator", summary: "How human values and our nine Educare methodologies come alive across lessons and daily school life." },
  { path: "/learning/srss-specials", label: "SRSS Specials", parent: "/learning", page: "learningSpecials", status: "page", editable: "append", owner: "Academic coordinator", summary: "SSEHV lessons, mother-tongue language classes (Tamil, Chinese, Telugu) and ICT learning." },
  { path: "/learning/co-curricular", label: "Sports, Enrichment & Support", parent: "/learning", page: "learningCoCurricular", status: "page", editable: "append", owner: "Academic coordinator", summary: "Football, chess, Scouts, arts, Walk for Values, reading & library, and learning support for every child." },

  // 03 School Life — what children experience
  { path: "/school-life", label: "School Life", page: "schoolLife", status: "page", owner: "Content editor", summary: "Everyday life at SRSS: morning assembly, uniform, vegetarian dining, sports, arts, service, leadership, facilities and moments." },
  // Tabs on the School Life page, in order (src/data/studentLife.js). Each opens its own panel (`tab`).
  { path: "/school-life/before-the-first-bell", label: "Before the First Bell", parent: "/school-life", page: "schoolLife", tab: "first-bell", anchor: "student-life-tabs", status: "section", owner: "Content editor", summary: "Silent sitting, prayers, the anthems and the pledge that begin each day." },
  { path: "/school-life/what-we-wear", label: "What We Wear at SRSS", parent: "/school-life", page: "schoolLife", tab: "what-we-wear", anchor: "student-life-tabs", status: "section", owner: "School office", summary: "The school uniform and sports attire, and how to order them." },
  { path: "/school-life/how-we-dine", label: "How We Dine at SRSS", parent: "/school-life", page: "schoolLife", tab: "how-we-dine", anchor: "student-life-tabs", status: "section", owner: "School office", summary: "Vegetarian food, the weekly menu and telling us about allergies." },
  { path: "/school-life/sports", label: "Sports", parent: "/school-life", page: "schoolLife", tab: "sports", anchor: "student-life-tabs", category: "Sports", status: "section", owner: "Content editor", summary: "Sports Day, cross country, football, badminton, chess and more." },
  { path: "/school-life/arts-culture", label: "Arts & Culture", parent: "/school-life", page: "schoolLife", tab: "arts-culture", anchor: "student-life-tabs", category: "Arts & Culture", status: "section", owner: "Content editor", summary: "Choral speaking, Awards Day, Merdeka Month and celebrations." },
  { path: "/school-life/service", label: "Service", parent: "/school-life", page: "schoolLife", tab: "service", anchor: "student-life-tabs", category: "Service", status: "section", owner: "Content editor", summary: "Visits, clean-ups, recycling and tree planting." },
  { path: "/school-life/leadership", label: "Student Leadership", parent: "/school-life", page: "schoolLife", tab: "leadership", anchor: "student-life-tabs", category: "Leadership", status: "section", owner: "Content editor", summary: "Prefects, librarians, monitors, mentors and the leadership camp." },
  { path: "/school-life/events", label: "Events", parent: "/school-life", page: "schoolLife", tab: "events", anchor: "student-life-tabs", status: "section", owner: "Content editor", summary: "The school calendar: celebrations and upcoming dates." },
  { path: "/school-life/facilities", label: "Facilities at SRSS", parent: "/school-life", page: "schoolLife", tab: "facilities", anchor: "student-life-tabs", status: "section", owner: "School office", summary: "The library, halls, labs, classrooms and games arena." },
  { path: "/school-life/step-inside", label: "Step inside SRSS.", parent: "/school-life", page: "schoolLife", tab: "step-inside", anchor: "student-life-tabs", status: "section", owner: "Content editor", summary: "Photographs, stories and achievements from school life." },
  // Aliases that open the Step inside SRSS. tab.
  { path: "/school-life/stories", label: "Stories", parent: "/school-life", page: "schoolLife", tab: "step-inside", alias: true, anchor: "news", status: "section", owner: "Content editor", summary: "School stories and student experiences." },
  { path: "/school-life/achievements", label: "Achievements", parent: "/school-life", page: "schoolLife", tab: "step-inside", alias: true, anchor: "news", category: "Achievements", status: "section", owner: "Content editor", summary: "Competitions, awards and accomplishments." },
  { path: "/school-life/gallery", label: "Photo Gallery", parent: "/school-life", page: "schoolLife", tab: "step-inside", alias: true, anchor: "school-life", status: "section", owner: "Content editor", summary: "Curated documentary photographs of learning, celebrations and friendship at SRSS." },
  // Full standalone pages under School Life
  { path: "/school-life/campus", label: "Campus & Learning Spaces", parent: "/school-life", page: "schoolCampus", status: "page", editable: "append", owner: "School office", summary: "Step inside SRSS: library, classrooms, hall, prayer hall, SSEHV lab, games arena and field." },
  { path: "/school-life/prayer-pledge-anthem", label: "Prayer, Pledge & Anthem", parent: "/school-life", page: "prayer", status: "page", owner: "Academic coordinator", summary: "Interactive assembly guide: Silent Sitting, school prayers, Negaraku, Rukun Negara, school anthem and pledge." },
  { path: "/school-life/uniform", label: "School Uniform & Grooming", parent: "/school-life", page: "uniformPolicy", status: "page", owner: "School office", summary: "The School Uniform, Personal Appearance & Grooming Policy for daily wear, PE, roles and religious options." },
  { path: "/school-life/vegetarian-food", label: "Vegetarian Food Policy", parent: "/school-life", page: "foodPolicy", status: "page", owner: "School office", summary: "The Vegetarian Food and School Activities Policy: daily meals, celebrations and dietary care." },

  // 04 Admissions — joining SRSS
  { path: "/admissions", label: "Admissions", page: "admissions", status: "page", editable: "append", owner: "Admissions officer", summary: "Why SRSS, Standard 1 and mid-year admission pathways, visits and admissions enquiries." },
  { path: "/admissions/fees", label: "School Fees & Calculator", parent: "/admissions", page: "fees", status: "page", owner: "Admissions officer", summary: "RM385 tuition, RM70 vendor meals, payment options and an interactive family fee calculator." },
  { path: "/admissions/fees/policy", label: "Fees and Payment Policy", parent: "/admissions/fees", page: "feePolicy", status: "page", owner: "Leadership", summary: "The School Fees and Payment Policy in full." },
  { path: "/admissions/sponsorship", label: "Sponsorship & Not-for-Profit", parent: "/admissions", page: "sponsorship", status: "page", owner: "Leadership", summary: "Full sponsorship for Pure Life Society and B40 families, hardship support and our 2025 not-for-profit finances." },
  { path: "/admissions/parent-partnership", label: "Parent Partnership & Orientation", parent: "/admissions", page: "partnership", status: "page", owner: "Leadership", summary: "The Parent–School Partnership and Shared Values Agreement, plus Year 1 Orientation 2027." },
  { path: "/admissions/year-1-orientation-2027", label: "Year 1 Orientation 2027", parent: "/admissions/parent-partnership", page: "orientation", status: "page", owner: "Academic coordinator", summary: "The Year 1 2027 parent orientation: KP2027, Alam dan Manusia, school hours, learning at home and assessment." },
  { path: "/admissions/faq", label: "Frequently Asked Questions", parent: "/admissions", page: "faq", status: "page", owner: "School office", summary: "Searchable answers about admissions, fees, curriculum, school hours, uniform, food and values." },

  // 05 Community & News — staying connected
  { path: "/community", label: "Community", page: "community", status: "page", owner: "Content editor", summary: "News, official announcements, calendar dates, SRSS25 Silver Jubilee and ways to get involved." },
  { path: "/news", label: "News, Notices & Calendar", parent: "/community", page: "newsHub", status: "page", owner: "Content editor", summary: "Official school announcements, school stories by category and the public school calendar." },
  { path: "/announcements", label: "School Announcements", parent: "/news", page: "announcements", status: "page", owner: "School office", summary: "Current public school notices from SRSS Connect." },
  { path: "/srss25", label: "SRSS25 Silver Jubilee", parent: "/community", page: "jubilee", status: "page", owner: "Content editor", summary: "SRSS25 (2002–2027) — 25 years of education for life, alumni memories and anniversary events." },
  { path: "/community/get-involved", label: "Alumni, Volunteers & Support", parent: "/community", page: "getInvolved", status: "page", owner: "School office", summary: "Reconnect as an alumnus, offer your time as a volunteer, support approved initiatives or join school-community life." },
  { path: "/resources", label: "Family Guides & Policies", parent: "/community", page: "resources", status: "page", editable: "append", owner: "School office", summary: "Printable guides, school prospectus, policies and quick website search." },

  // 06 Contact — reach & visit us
  { path: "/contact", label: "Contact & Visit Us", page: "contact", status: "page", owner: "School office", summary: "Address in Kuala Lumpur, interactive map, phone, email, office hours, visits and general enquiries." },

  // 07 Legal — handled by the legal registry (src/legal/registry.js)
  { path: "/legal", label: "Legal & Policies", page: "legal", status: "page", owner: "Privacy steward", summary: "Privacy, terms, child safeguarding and the School’s eleven approved legal policies." },
];

// Pages marked `editable` wait on or accept verified content from the school (Content › Website pages).
export const sitePageId = (path) => `site${path.replace(/\//g, "-")}`;
export const editablePages = () => SITE.filter((entry) => entry.editable);

// The one template every editable page starts from. Empty fields and rows are simply not shown.
export const SITE_PAGE_TEMPLATE = {
  title: "",
  intro: "",
  heroImage: "",
  heroImageAlt: "",
  sections: [{ heading: "", body: "", image: "", imageAlt: "" }],
  timeline: [{ year: "", title: "", text: "" }],
  people: [{ name: "", role: "", image: "", imageAlt: "" }],
  documents: [{ title: "", description: "", link: "" }],
};

// The parts of a page that have content, or null when nothing has been written yet.
export function pageContent(content) {
  if (!content) return null;
  const sections = (content.sections || []).filter((item) => item.heading?.trim() || item.body?.trim());
  const timeline = (content.timeline || []).filter((item) => item.year?.trim() || item.title?.trim());
  const people = (content.people || []).filter((item) => item.name?.trim());
  const documents = (content.documents || []).filter((item) => item.title?.trim() && item.link?.trim());
  const hasBody = content.intro?.trim() || sections.length || timeline.length || people.length || documents.length;
  return hasBody ? { ...content, sections, timeline, people, documents } : null;
}

// Old addresses → canonical ones. Also mirrored as permanent (301) redirects in firebase.json.
export const REDIRECTS = {
  // About v2 → v3
  "/about/school-profile": "/about",
  "/about/pure-life-society": "/about/our-story",
  "/about/human-excellence": "/about/sai-educare",
  "/about/sathya-sai-education": "/about/sai-educare",
  "/about/inspiration": "/about/vision-mission",
  "/about/governance": "/about/people",
  "/about/leadership-governance": "/about/people",
  "/about/our-educators": "/about/people",
  "/about/our-people": "/about/people",
  "/about/why-srss": "/admissions",
  "/about/campus": "/school-life/campus",
  "/about/our-commitment": "/admissions/sponsorship",
  "/about/silver-jubilee": "/srss25",

  // Learning v2 → v3
  "/learning/curriculum": "/learning",
  "/learning/learning-journey": "/learning",
  "/learning/human-values": "/learning/methodologies",
  "/learning/SRSSSpecials": "/learning/srss-specials",
  "/learning/enrichment": "/learning/co-curricular",
  "/learning/reading-library": "/learning/co-curricular",
  "/learning/learning-support": "/learning/co-curricular",
  "/learning/learning-environment": "/school-life/campus",

  // Student Life → School Life
  "/student-life": "/school-life",
  "/student-life/before-the-first-bell": "/school-life/before-the-first-bell",
  "/student-life/what-we-wear": "/school-life/what-we-wear",
  "/student-life/how-we-dine": "/school-life/how-we-dine",
  "/student-life/events": "/school-life/events",
  "/student-life/sports": "/school-life/sports",
  "/student-life/arts-culture": "/school-life/arts-culture",
  "/student-life/service": "/school-life/service",
  "/student-life/leadership": "/school-life/leadership",
  "/student-life/facilities": "/school-life/facilities",
  "/student-life/step-inside": "/school-life/step-inside",
  "/student-life/achievements": "/school-life/achievements",
  "/student-life/stories": "/school-life/stories",
  "/student-life/gallery": "/school-life/gallery",
  "/student-life/uniform": "/school-life/uniform",
  "/student-life/vegetarian-food": "/school-life/vegetarian-food",

  // Join → Admissions & Community
  "/join": "/admissions",
  "/join/why-srss": "/admissions",
  "/join/admissions": "/admissions",
  "/join/how-to-apply": "/admissions",
  "/join/book-a-visit": "/admissions",
  "/join/admissions-faq": "/admissions/faq",
  "/join/fees": "/admissions/fees",
  "/join/fees/policy": "/admissions/fees/policy",
  "/join/fees/sponsorship": "/admissions/sponsorship",
  "/join/parent-partnership": "/admissions/parent-partnership",
  "/join/get-involved": "/community/get-involved",
  "/join/alumni": "/community/get-involved",
  "/join/volunteer": "/community/get-involved",
  "/join/support-srss": "/community/get-involved",
  "/join/parents-community": "/community/get-involved",

  // Resources v2 → v3
  "/resources/calendar": "/news",
  "/resources/news": "/news",
  "/resources/notices": "/announcements",
  "/resources/downloads": "/resources",
  "/resources/policies": "/resources",
  "/resources/faq": "/admissions/faq",
  "/faq": "/admissions/faq",
  "/resources/contact": "/contact",
  "/resources/prayer-pledge-anthem": "/school-life/prayer-pledge-anthem",
  "/resources/year-1-orientation-2027": "/admissions/year-1-orientation-2027",

  // Legal legacy redirects
  "/legal/privacy-policy": "/legal/privacy",
  "/legal/terms-of-use": "/legal/terms",
  "/legal/intellectual-property": "/legal/acceptable-use",
  "/legal/child-protection": "/legal/child-safeguarding",
};

// Default section anchors appended in the browser when a legacy path had no explicit hash.
export const REDIRECT_ANCHORS = {
  "/about/school-profile": "#at-a-glance",
  "/about/pure-life-society": "#pure-life-society",
  "/about/human-excellence": "#human-excellence",
  "/about/governance": "#governance",
  "/about/leadership-governance": "#governance",
  "/about/our-educators": "#educators",
  "/about/why-srss": "#why-srss",
  "/about/our-commitment": "#not-for-profit",
  "/learning/learning-journey": "#learning-journey",
  "/learning/reading-library": "#library",
  "/learning/learning-support": "#support",
  "/student-life/events": "#calendar",
  "/student-life/stories": "#stories",
  "/student-life/achievements": "#stories",
  "/join/how-to-apply": "#how-to-apply",
  "/join/book-a-visit": "#how-to-apply",
  "/join/alumni": "#alumni",
  "/join/volunteer": "#volunteer",
  "/join/support-srss": "#support-srss",
  "/join/parents-community": "#parents-community",
  "/resources/calendar": "#calendar",
  "/resources/news": "#stories",
  "/resources/policies": "#policies",
};

const byPath = Object.fromEntries(SITE.map((entry) => [entry.path, entry]));
export const siteEntry = (path) => byPath[path];

// Path → { entry, redirect }. Legal policy slugs resolve to the legal page; unknown paths to "notFound".
export function resolvePath(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (REDIRECTS[path]) return { redirect: REDIRECTS[path] };
  if (byPath[path]) return { entry: byPath[path] };
  // SRSS Connect public notice pages: /announcements/<id> (only sanitized public copies exist).
  if (/^\/announcements\/[A-Za-z0-9_-]{1,128}$/.test(path)) return { entry: { path, label: "Announcement", parent: "/announcements", page: "announcement", slug: path.slice(15) } };
  if (path.startsWith("/legal/")) return { entry: { path, label: "Legal & Policies", parent: "/legal", page: "legal", slug: path.slice(7) } };
  return { entry: { path, label: "Page not found", page: "notFound" } };
}

// Home › About › Our Story & Pure Life Society
export function breadcrumbs(entry) {
  const trail = [];
  let current = entry;
  while (current?.parent) { current = byPath[current.parent]; if (current) trail.unshift(current); }
  return [byPath["/"], ...trail.filter((item) => item.path !== "/"), entry];
}

export const childrenOf = (path) => SITE.filter((entry) => entry.parent === path);

// Simple public search across page names and summaries (the FAQ page searches its own answers).
export function searchSite(query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return SITE.map((entry) => {
    const haystack = `${entry.label} ${entry.summary || ""}`.toLowerCase();
    const score = terms.reduce((total, term) => total + (entry.label.toLowerCase().includes(term) ? 3 : 0) + (haystack.includes(term) ? 1 : 0), 0);
    return { entry, score };
  }).filter((result) => result.score > 0 && result.entry.page !== "notFound").sort((a, b) => b.score - a.score).slice(0, 8).map((result) => result.entry);
}
