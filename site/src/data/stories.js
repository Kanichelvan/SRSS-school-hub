// One School Stories system (Architecture v2.0): a story is written once, tagged with a category, and
// appears automatically on the homepage, Resources › News and the matching Student Life page.
// The hub's news editor offers exactly these categories.
export const STORY_CATEGORIES = ["School News", "Achievements", "Academic", "Sports", "Arts & Culture", "Service", "Leadership", "Community", "SRSS25"];

// Older stories used "Values in Action" before the categories were settled.
const LEGACY = { "Values in Action": "Service" };
export const storyCategory = (item) => LEGACY[item.category] || item.category || (item.type === "Event" ? "Event" : "School News");

// Story category filter links for News & Community.
export const STUDENT_LIFE_CATEGORIES = [
  ["Achievements", "/news?category=Achievements#stories"],
  ["Sports", "/news?category=Sports#stories"],
  ["Arts & Culture", "/news?category=Arts%20%26%20Culture#stories"],
  ["Service", "/news?category=Service#stories"],
  ["Leadership", "/news?category=Leadership#stories"],
  ["SRSS25", "/news?category=SRSS25#stories"],
];
