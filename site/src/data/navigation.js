// Public site navigation — Website Architecture v3.0 (visitor-first sitemap).
// About · Learning · School Life · Admissions · Community · Contact, plus search, Book a Visit, and Sign In.
// Every href is a canonical path from src/data/siteMap.js, opening a real, purposeful page.
export const siteNav = [
  {
    label: "About",
    href: "/about",
    intro: "Who we are, our philosophy, heritage, and the people behind every child’s journey.",
    groups: [
      {
        title: "About SRSS",
        links: [
          ["Our Story", "/about/our-story"],
          ["Vision, Mission & Inspiration", "/about/vision-mission"],
          ["Sai Educare & Human Excellence", "/about/sai-educare"],
          ["Leadership, Educators & Governance", "/about/people"],
          ["Community Voices", "/about/voices"],
        ],
      },
    ],
  },
  {
    label: "Learning",
    href: "/learning",
    intro: "Malaysia’s national curriculum united with Sathya Sai Educare, languages, ICT and whole-child enrichment.",
    groups: [
      {
        title: "Learning at SRSS",
        links: [
          ["Curriculum & School Hours", "/learning"],
          ["Values & Methodologies", "/learning/methodologies"],
          ["SRSS Specials (SSEHV, Languages & ICT)", "/learning/srss-specials"],
          ["Sports, Enrichment & Support", "/learning/co-curricular"],
        ],
      },
    ],
  },
  {
    label: "School Life",
    href: "/school-life",
    intro: "Everyday life at SRSS: campus spaces, morning assembly, uniform, vegetarian food and school moments.",
    groups: [
      {
        title: "The school day",
        links: [
          ["Before the First Bell", "/school-life/before-the-first-bell"],
          ["What We Wear at SRSS", "/school-life/what-we-wear"],
          ["How We Dine at SRSS", "/school-life/how-we-dine"],
        ],
      },
      {
        title: "Experiences",
        links: [
          ["Sports", "/school-life/sports"],
          ["Arts & Culture", "/school-life/arts-culture"],
          ["Service", "/school-life/service"],
          ["Student Leadership", "/school-life/leadership"],
        ],
      },
      {
        title: "Spaces & moments",
        links: [
          ["Campus & Learning Spaces", "/school-life/campus"],
          ["Facilities at SRSS", "/school-life/facilities"],
          ["Step inside SRSS.", "/school-life/step-inside"],
          ["Events", "/school-life/events"],
        ],
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    intro: "Why families choose SRSS, how admission works, transparent fees, sponsorship and helpful answers.",
    groups: [
      {
        title: "Joining SRSS",
        links: [
          ["Why SRSS & How to Apply", "/admissions"],
          ["School Fees & Calculator", "/admissions/fees"],
          ["Sponsorship & Not-for-Profit", "/admissions/sponsorship"],
          ["Parent Partnership & Orientation", "/admissions/parent-partnership"],
          ["Frequently Asked Questions", "/admissions/faq"],
        ],
      },
    ],
  },
  {
    label: "Community",
    href: "/community",
    intro: "School news, official announcements, calendar dates, our Silver Jubilee and ways to get involved.",
    groups: [
      {
        title: "Stay Connected",
        links: [
          ["News, Notices & Calendar", "/news"],
          ["SRSS25 Silver Jubilee", "/srss25"],
          ["Alumni, Volunteers & Support", "/community/get-involved"],
          ["Family Guides & Policies", "/resources"],
        ],
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    direct: true,
    intro: "Address, directions, office hours and how to reach Sekolah Rendah Sathya Sai.",
    groups: [],
  },
];

// Not a menu: a direct link to the secure sign-in gateway. The individual hubs appear after sign-in.
export const signInLink = { label: "Sign In", href: "/login" };
