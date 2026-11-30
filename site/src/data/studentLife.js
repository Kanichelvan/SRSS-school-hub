// Student Life tabs (user brief, 30 Nov 2026). Each tab has its own address in src/data/siteMap.js
// (`tab` names the panel it opens) and its content here, so the page, the menu and the tests agree.
// Facts come from the School; keep wording plain and add nothing the School has not confirmed.

// Tab order on /student-life. The landing page opens the first tab.
export const STUDENT_LIFE_TABS = ["first-bell", "what-we-wear", "how-we-dine", "sports", "arts-culture", "service", "leadership", "events", "facilities", "step-inside"];

// Photographs supplied by the School on 30 November 2026 (originals in public/assets/photos/student-life/originals).
const dir = "/assets/photos/student-life";
const photo = (id, widths, [width, height], alt, focal = "50% 50%") => ({
  id, alt, focal, width: widths.at(-1), height: Math.round((height * widths.at(-1)) / width),
  src: `${dir}/${id}-${widths.at(-1)}.webp`,
  srcSet: widths.map((w) => `${dir}/${id}-${w}.webp ${w}w`).join(", "),
});
const LANDSCAPE = [480, 960, 1280], LARGE = [480, 960, 1440], PORTRAIT = [480, 960];

export const PHOTOS = {
  footballHandshake: photo("football-handshake", LANDSCAPE, [1280, 960], "SRSS footballers in maroon jerseys shaking hands with the opposing team in purple on a grass pitch.", "50% 60%"),
  houseGreen: photo("house-green", LARGE, [2000, 1500], "Pupils of the green sports house in green T-shirts with their teachers, in rows in front of the pink school building.", "50% 58%"),
  houseBlue: photo("house-blue", LARGE, [2000, 1500], "Pupils of the blue sports house in navy T-shirts with their teachers, in rows in front of the pink school building.", "50% 58%"),
  houseRed: photo("house-red", LARGE, [2000, 1500], "Pupils of the red sports house in red T-shirts with their teachers, in rows in front of the pink school building.", "50% 58%"),
  houseYellow: photo("house-yellow", LARGE, [2000, 1500], "Pupils of the yellow sports house in yellow T-shirts with their teachers, in rows in front of the pink school building.", "50% 58%"),
  stickRelay: photo("sports-day-stick-relay", LANDSCAPE, [1280, 960], "Pupils dribbling footballs around cones with hockey sticks in a Sports Day relay on the school field.", "50% 60%"),
  badmintonJejakJuara: photo("badminton-jejak-juara-2026", PORTRAIT, [960, 1280], "An SRSS pupil holding a badminton racket in front of the Jejak Juara 2026 badminton championship backdrop at Stadium Titiwangsa, Kuala Lumpur.", "38% 52%"),
  badmintonTeam: photo("badminton-team", LANDSCAPE, [1280, 960], "Five SRSS pupils holding their badminton rackets on court at a badminton tournament.", "50% 55%"),
  tugOfWarGreen: photo("tug-of-war-green", LARGE, [1500, 1125], "Girls of the green house pulling on the rope in a tug-of-war on the school field.", "55% 50%"),
  tugOfWarBlue: photo("tug-of-war-blue", LARGE, [1500, 1125], "Girls of the blue house straining on the rope in a tug-of-war while a teacher watches.", "55% 55%"),
  guidedRelaxation: photo("guided-relaxation", PORTRAIT, [960, 1280], "Rows of pupils lying on mats in the school hall during a guided relaxation session.", "50% 62%"),
  mandalaColouring: photo("mandala-colouring", PORTRAIT, [960, 1280], "Pupils colouring mandala patterns with coloured pencils on the floor.", "50% 55%"),
  sharingASnack: photo("sharing-a-snack", LANDSCAPE, [1280, 960], "Pupils in purple and orange sports jerseys sitting cross-legged on the floor, eating sandwiches together.", "50% 45%"),
};

// How We Dine at SRSS: the school canteen (supplied by the School, 30 Nov 2026). Not part of the gallery.
export const CANTEEN_PHOTO = photo("school-canteen", LARGE, [1671, 941], "SRSS pupils in their lavender uniforms smiling over steel trays of rice, vegetables and bananas at long tables in the school canteen, beneath signs reading “Simple Food, High Thinking, Bright Futures” and “Grateful, Nourished, Ready to Serve”.", "50% 55%");

// The "Step inside SRSS." gallery opens with the newest documentary photographs.
export const STEP_INSIDE_PHOTOS = [
  PHOTOS.footballHandshake, PHOTOS.tugOfWarGreen, PHOTOS.houseYellow, PHOTOS.badmintonTeam, PHOTOS.stickRelay, PHOTOS.mandalaColouring,
  PHOTOS.houseRed, PHOTOS.guidedRelaxation, PHOTOS.tugOfWarBlue, PHOTOS.houseGreen, PHOTOS.badmintonJejakJuara, PHOTOS.sharingASnack, PHOTOS.houseBlue,
];

// ---------- Before the First Bell (order and wording: AGENTS.md, 10 Oct 2026) ----------
export const FIRST_BELL = [
  ["silent-sitting", "Silent Sitting", "Ten quiet minutes at 7.30 am: a mindfulness practice with creative visualisation."],
  ["prayers", "School Prayers", "Prayers for the morning, before the midday meal and at the close of the day."],
  ["negaraku", "Negaraku", "The national anthem, sung together."],
  ["rukun-negara", "Rukun Negara", "The five national principles, recited as one."],
  ["anthem", "SRSS Anthem", "The school song, sung in Bahasa Melayu."],
  ["pledge", "School Pledge", "Said aloud with the right hand raised: a promise to live the five human values."],
];

// ---------- How we dine: the weekly menu (supplied by the School, 30 Nov 2026) ----------
export const WEEKLY_MENU = [
  { day: "Monday", cuisine: "Indian", dishes: ["Paneer tikka wrap or kathi roll with yoghurt dip", "Vegetable uthappam with onion chutney", "Methi paratha with sabzi", "Puri with potato curry", "Masala dosa with sambar and coconut chutney"] },
  { day: "Tuesday", cuisine: "Chinese", dishes: ["Vegetarian chicken rice", "Noodles", "Hokkien noodles", "Singapore mee hoon", "Mee hoon soup", "Dumplings and vegetable soup"] },
  { day: "Wednesday", cuisine: "Malaysian", dishes: ["Vegetarian nasi lemak", "Mee hoon goreng", "Mee mamak"] },
  { day: "Thursday", cuisine: "Western", dishes: ["Tortilla wrap with avocado and black beans", "Bow-tie pasta salad with pesto", "Penne pasta with white sauce", "Grilled corn sandwich with hung curd dip and oranges", "Grilled onion and cheese sandwich with carrot sticks and nuts", "Quinoa salad or vegetable upma", "Cheesy spinach and corn toast, or creamy white-sauce spinach and corn toast"] },
  { day: "Friday", cuisine: "Special menu", dishes: ["A special menu each Friday"] },
];

// ---------- Sports (supplied by the School, 30 Nov 2026) ----------
export const SPORTS_DAY = [
  { group: "On the track", events: [
    ["Sprints", "Tahap 1 (Years 1–3) run the 50 m, 60 m and 80 m. Tahap 2 (Years 4–6) run the 100 m and 200 m."],
    ["Hurdles (Lari Berpagar)", "The 80 m hurdles, the official under-12 distance, over lower 0.762 m hurdles."],
    ["Relays (Lari Berganti-ganti)", "4 × 100 m and 4 × 200 m for the upper primary, and shorter shuttle relays such as 4 × 50 m for the lower primary."],
  ] },
  { group: "In the field", events: [
    ["Jumps", "Long jump (Lompat Jauh) and high jump (Lompat Tinggi)."],
    ["Throws", "Shot put (Lontar Peluru), with a 2.72 kg shot for boys and girls."],
  ] },
  { group: "House against house", events: [
    ["Sukantara", "Before Sports Day, almost every Year 4–6 pupil attempts the basic standards, such as the 100 m, 200 m and long jump, to earn participation points for their sports house (Rumah Sukan)."],
    ["Sukaneka", "Fun obstacle, sack and balancing races for Years 1 and 2."],
    ["Tug-of-war and march-past", "Tarik Tali and Perbarisan: house-against-house contests and themed opening parades that count heavily towards the House Championship trophy."],
    ["Open races", "Exhibition sprints and relays for parents (Acara Ibu Bapa), teachers (Acara Guru) and school staff."],
  ] },
];
export const YEAR_ROUND_SPORTS = [
  ["Team and field sports", "Football and netball"],
  ["Racquet, table and target sports", "Badminton, table tennis and tennis"],
  ["Mind sport", "Chess"],
];

// ---------- Arts & Culture, Service and Leadership ----------
export const MERDEKA_ACTIVITIES = ["Quizzes", "Patriotic poster drawing", "Colouring", "Singing patriotic songs", "Stories of national leaders", "The Jalur Gemilang flying across the school compound"];
export const AWARDS_DAY_ITEMS = ["Drama", "Choral speaking", "Public speaking", "Dikir barat", "Sketches"];

export const SERVICE = [
  ["Old folks' home visits", "Pupils visit elderly residents and spend time with them."],
  ["Walk for Values", "Walking together for the human values, so children see that they belong to one human family."],
  ["Recycling", "Recycling initiatives that build care for the environment."],
  ["Tree planting", "Planting trees with the school community."],
  ["Community Cleaning Club", "Cleaning the parks and fields around the school."],
  ["Cleanliness Day", "Pupils clean and care for their own school together."],
];

export const LEADERSHIP_ROLES = [
  ["The Prefectorial Board", "Prefects (Pengawas) set the example and help their teachers keep the school day running smoothly."],
  ["Librarians", "Pupil librarians help run the school library and guide their classmates to books."],
  ["Class monitors", "Each class has monitors who help the teacher and lead their classmates day to day."],
  ["NILAM reading champions", "Pupils recognised for their reading in NILAM, the national reading programme."],
  ["The mentor–mentee programme", "Mentoring that gives pupils guidance, encouragement and someone to turn to."],
  ["The annual leadership camp", "A camp each year where pupils practise planning, leading and working as a team."],
];
