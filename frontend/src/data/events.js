const upcomingDetails = {
  featured: false,
  date: "Date to be announced",
  isoDate: "",
  venue: "Venue to be announced",
  status: "open",
  duration: "To be announced",
  schedule: [],
  eligibility: "Eligibility will be announced with the event details.",
  rules: []
};

export const SAMPLE_EVENTS = [
  {
    ...upcomingDetails,
    id: "workshop",
    title: "Workshops",
    category: "Workshops",
    featured: true,
    format: "Hands-on session",
    shortDescription: "A hands-on session for learning and applying data skills.",
    description: "Workshop topics and materials will be announced with the event details.",
    artwork: "/src/assets/images/event_visual_essay_1797847393971.jpg",
    artworkAlt: "Layered paper study used as sample workshop artwork.",
    artworkVariant: "strata"
  },
  {
    ...upcomingDetails,
    id: "hackathon",
    title: "Hackathon",
    category: "Hackathons",
    format: "Hackathon",
    shortDescription: "Work on a data problem and present your solution.",
    description: "The problem statement, team rules, and submission details will be announced with the event details.",
    artwork: "/src/assets/images/event_data_sprint_1797847391424.jpg",
    artworkAlt: "Grid paper and acrylic blocks used as sample hackathon artwork.",
    artworkVariant: "matrix"
  },
  {
    ...upcomingDetails,
    id: "internship-talk",
    title: "Internship Talk",
    category: "Internship Talk",
    format: "Talk and Q&A",
    shortDescription: "A session on finding internships, preparing applications, and discussing your projects.",
    description: "Speaker details and the schedule will be announced with the event details.",
    artwork: "/src/assets/images/event_ethics_roundtable_1797847391433.jpg",
    artworkAlt: "Seminar room used as sample internship talk artwork.",
    artworkVariant: "orbit"
  }
];

export const EVENT_CATEGORIES = ['All', 'Workshops', 'Hackathons', 'Internship Talk'];

export const EVENT_STATUS_LABELS = {
  open: 'Open',
  full: 'Full',
  closed: 'Closed'
};
