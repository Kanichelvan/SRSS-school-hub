// Names shown on About › Our People, from the School's staff list of 12 November 2026.
// Public page: names and roles only. Never add emails, phone numbers or identity numbers here.
// The Principal and Senior Assistant of Academic portraits/reflections are sourced from data/voices.js;
// portraits and concise public portfolio descriptions for the remaining Senior Assistants live in SENIOR_ASSISTANT_PROFILES.
export const BOARD = ["Maniam Kaliannan", "V Sugumaran", "Billy Fong", "Nalini Arumugam", "B Yoga Mithran Balakrishnan", "Santosh Govind"].map((name) => ({ name, role: "Board of Governors" }));
export const SENIOR_TEAM = [
  { name: "Vasanthi Devi Subramaniam", role: "Senior Assistant of Student Affairs" },
  { name: "Pei Phing Elaine Ong", role: "Senior Assistant of Co-Curriculum" },
];
export const SENIOR_ASSISTANT_PROFILES = {
  "Vasanthi Devi Subramaniam": {
    image: "/assets/photos/processed/senior-assistant-vasanthi-devi-819x1024.jpg",
    alt: "Portrait of Vasanthi Devi Subramaniam, Senior Assistant of Student Affairs",
    summary: "Student welfare, discipline, pastoral care and safeguarding across daily school life.",
  },
  "Pei Phing Elaine Ong": {
    image: "/assets/photos/processed/senior-assistant-elaine-ong-819x1024.jpg",
    alt: "Portrait of Pei Phing Elaine Ong, Senior Assistant of Co-Curriculum",
    summary: "Sports, clubs, societies, uniformed units and whole-child co-curricular growth.",
  },
};
export const TEACHERS = [
  "Pravina Govindasamy", "Puvaneswary Kandasamy", "Vicanes Gunasekaran", "Devi Mathavan",
  "Prema Latha S. Kandasamy", "Vimala Selvarajo", "Gayathiry Ponnakovandan", "Divija Ramanaidu",
  "Dharrmin Raam Jegathesan", "Vishwareena Vanoo", "Karishma Vishaaluxmee V. Ramanathan",
  "Thirumurugan Jayapalan", "Vinmugil Sivaraman", "Dinnishyasree Ravichandren", "Yahnusha Sri K Anbarasan",
].map((name) => ({ name, role: "Teacher" }));
export const OFFICE = [
  { name: "Letchumi Radakrishnan", role: "Clerk" },
  { name: "Mary", role: "Cook" },
  { name: "Santosh", role: "Security Guard" },
];
export const VOLUNTEERS = [
  { name: "Dr Kanichelvan", role: "Digital Administrator (Volunteer), SRSS Digital Hub" },
  { name: "Ms Thanaletchumy", role: "Remedial Aid, Tamil Language Teacher, Library Management" },
  { name: "Mr Tan Suei", role: "Garden & Landscape" },
  { name: "Mr Vijin", role: "Facilities Management" },
];
