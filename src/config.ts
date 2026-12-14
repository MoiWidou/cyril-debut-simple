// ✏️ Edit everything here — no other file needs to change.
export const CONFIG = {
  name: "Cyril Lina Bandelaria",
  firstName: "Cyril",
  eventStartISO: "2027-01-25T17:00:00+08:00", // ISO with timezone
  durationHours: 5,
  dateLabel: "January 25, 2027",
  timeLabel: "5:00 in the evening",
  celebration: "Cyril's 18th Birthday",
  venue: "The Garden Pavilion",
  address: "123 Sunset Avenue, Tagaytay City, Cavite",
  dressCode: "Formal — champagne, gold & warm neutrals",
  motif: "Golden Hour",
  music: "/audio/golden-hour.mp3", // add your own licensed file here
  heroPhoto: "/photos/hero.jpg",
  portraitPhoto: "/photos/portrait.jpg",
  venuePhoto: "/photos/venue.jpg",
  note: "Eighteen years of memories, dreams, laughter, and countless blessings. As I step into a new chapter of my life, I would love to celebrate this special milestone surrounded by the people who have made my journey meaningful.",
  quote: "Some of the best things happen in the last light of the day.",
};

export type Photo = { src: string; caption: string; category: string };
export const PHOTOS: Photo[] = [
  { src: "/photos/g1.jpg", caption: "Where it began", category: "Childhood" },
  { src: "/photos/g2.jpg", caption: "Growing up", category: "Growing Up" },
  { src: "/photos/g3.jpg", caption: "With family", category: "Family & Friends" },
  { src: "/photos/g4.jpg", caption: "A favorite day", category: "Favorite Moments" },
  { src: "/photos/g5.jpg", caption: "Golden light", category: "Pre-Debut Shoot" },
  { src: "/photos/g6.jpg", caption: "With friends", category: "Family & Friends" },
];

export const PROGRAM = [
  ["5:00 PM", "Guest Arrival & Registration"], ["5:30 PM", "Opening Prayer"],
  ["5:35 PM", "Welcome Remarks"], ["5:45 PM", "Grand Entrance of the Debutant"],
  ["6:15 PM", "Dinner"], ["7:15 PM", "18 Roses"], ["7:45 PM", "18 Candles"],
  ["8:15 PM", "18 Bills"], ["8:30 PM", "Special Performances"],
  ["9:00 PM", "Birthday Celebration"], ["9:45 PM", "Closing Remarks"],
];

// ✉️ RSVP — guests reply through the form; the endpoint (see api/rsvp.ts) sends the email + text.
export const RSVP = {
  endpoint: "/api/rsvp",
  maxGuests: 5, // most people one reply can cover
  deadline: "January 10, 2027",
};