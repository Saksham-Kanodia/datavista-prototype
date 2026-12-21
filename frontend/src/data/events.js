export const SAMPLE_EVENTS = [
  {
    id: 'data-sprint',
    title: 'Data Sprint',
    category: 'Challenge',
    featured: true,
    date: 'Sample Day 1 · 10:00',
    isoDate: '2026-03-14',
    venue: 'Block B Design Studio (Sample)',
    status: 'open',
    format: 'Pairs or Solo',
    duration: '3 hours',
    shortDescription:
      'Turn an unfamiliar public dataset into one sharp visual argument and a three-minute presentation.',
    description:
      'Participants receive a cleaned sample dataset at check-in and work against the clock to inspect patterns, frame one clear question, and design an editorial chart or interactive notebook. This sample listing can be replaced directly with finalized DATAVISTA copy.',
    schedule: [
      { time: '09:30', label: 'Check-in and dataset briefing (sample)' },
      { time: '10:00', label: 'Exploration and sketching sprint begins' },
      { time: '12:00', label: 'Mid-sprint critique with mentors' },
      { time: '13:00', label: 'Final submissions and short demos' }
    ],
    eligibility:
      'Open to undergraduate and postgraduate students from any department. No prior competition experience required.',
    rules: [
      'Bring your own laptop and preferred analysis or design tools.',
      'Cite every external reference or lookup table you include.',
      'Submit a single shareable summary view before the timer closes.',
      'Keep sample team sizes between one and two participants.'
    ],
    artwork: '/src/assets/images/event_data_sprint_1797847391424.jpg',
    artworkAlt: 'Monochrome still life of geometric acrylic blocks beside grid paper sheets and pencils (sample image).',
    artworkVariant: 'matrix'
  },
  {
    id: 'visual-essay',
    title: 'Visual Essay Lab',
    category: 'Workshop',
    featured: true,
    date: 'Sample Day 1 · 14:30',
    isoDate: '2026-03-14',
    venue: 'Seminar Hall 2 (Sample)',
    status: 'open',
    format: 'Individual',
    duration: '2 hours',
    shortDescription:
      'A hands-on session on typography, pacing, and narrative structure for data-driven storytelling.',
    description:
      'Move past cluttered slide decks. In this guided workshop, students dissect a sequence of charts, remove visual noise, and recompose them into a readable scroll-friendly essay. Placeholder details are included for senior review.',
    schedule: [
      { time: '14:15', label: 'Doors open and workbook handout (sample)' },
      { time: '14:30', label: 'Layout hierarchy and chart critique' },
      { time: '15:15', label: 'Guided redesign exercise' },
      { time: '16:15', label: 'Pin-up review and Q&A' }
    ],
    eligibility:
      'Open to students interested in visual communication, journalism, design, or analytics.',
    rules: [
      'Basic familiarity with spreadsheets or vector tools is helpful but optional.',
      'All exercises use prepared sample CSV files provided at the venue.',
      'Please arrive ten minutes early so seating can be arranged smoothly.'
    ],
    artwork: '/src/assets/images/event_visual_essay_1797847393971.jpg',
    artworkAlt: 'Monochrome fine art study of sculpted paper ridges meeting matte dark planes (sample image).',
    artworkVariant: 'strata'
  },
  {
    id: 'query-arena',
    title: 'Query Arena',
    category: 'Competition',
    featured: true,
    date: 'Sample Day 2 · 11:00',
    isoDate: '2026-03-15',
    venue: 'Main Lecture Hall (Sample)',
    status: 'open',
    format: 'Individual',
    duration: '90 minutes',
    shortDescription:
      'Timed SQL and structured reasoning rounds focused on clarity, correctness, and clean query logic.',
    description:
      'Three escalating rounds challenge participants to read schema diagrams carefully, debug edge cases, and write clean queries against a synthetic campus dataset. Replace this placeholder summary once the organizing team finalizes problem tracks.',
    schedule: [
      { time: '10:40', label: 'System check and sample schema walkthrough' },
      { time: '11:00', label: 'Round 1: Foundations and filtering' },
      { time: '11:35', label: 'Round 2: Joins and aggregations' },
      { time: '12:05', label: 'Round 3: Diagnostic reasoning' }
    ],
    eligibility:
      'Open to registered college students familiar with introductory relational databases.',
    rules: [
      'Individual participation only during timed query rounds.',
      'Standard SQL reference documentation is permitted as configured by organizers.',
      'Final tie-breaking uses submission clarity and completion order.'
    ],
    artwork: '/src/assets/images/event_query_arena_1797847392269.jpg',
    artworkAlt: 'Monochrome architectural photograph of a university lecture hall with stepped seating (sample image).',
    artworkVariant: 'grid'
  },
  {
    id: 'ethics-roundtable',
    title: 'Data & Society Roundtable',
    category: 'Talk',
    featured: false,
    date: 'Sample Day 2 · 15:00',
    isoDate: '2026-03-15',
    venue: 'Library Seminar Room (Sample)',
    status: 'full',
    format: 'Moderated Session',
    duration: '75 minutes',
    shortDescription:
      'An intimate table discussion on sampling bias, consent, and transparency in everyday student research.',
    description:
      'Designed as a small-circle conversation rather than a lecture, this session examines real case prompts around data collection on campus. Currently marked as full in this prototype to demonstrate the full-capacity registration state.',
    schedule: [
      { time: '14:50', label: 'Seating and discussion prompt cards (sample)' },
      { time: '15:00', label: 'Opening framing and case introductions' },
      { time: '15:25', label: 'Small-group table debate' },
      { time: '16:00', label: 'Shared takeaways and closing notes' }
    ],
    eligibility:
      'Open across all disciplines; seating in this sample event is intentionally capped to demonstrate the full state.',
    rules: [
      'Advance registration is required for the roundtable format.',
      'Please avoid recording fellow participants without explicit consent.',
      'Questions can be shared in advance once final intake forms open.'
    ],
    artwork: '/src/assets/images/event_ethics_roundtable_1797847391433.jpg',
    artworkAlt: 'Warm timber seminar table surrounded by matte black chairs inside a sunlit university library room.',
    artworkVariant: 'orbit'
  },
  {
    id: 'notebook-clinic',
    title: 'Reproducible Notebook Clinic',
    category: 'Workshop',
    featured: false,
    date: 'Sample Day 3 · 10:30',
    isoDate: '2026-03-16',
    venue: 'Computing Lab 4 (Sample)',
    status: 'open',
    format: 'Pairs',
    duration: '2 hours',
    shortDescription:
      'Practical habits for structuring code, notes, and charts so project teammates can rerun your work cleanly.',
    description:
      'Learn how to turn messy exploration scripts into organized, documented notebooks ready for academic review or portfolio sharing. This slot uses an original CSS geometric placeholder card until final event artwork arrives.',
    schedule: [
      { time: '10:15', label: 'Environment checklist (sample)' },
      { time: '10:30', label: 'Folder structure and dependency notes' },
      { time: '11:15', label: 'Refactoring exercise on a sample project' },
      { time: '12:05', label: 'Peer handoff test' }
    ],
    eligibility:
      'Open to students working with Python, R, or JavaScript notebooks.',
    rules: [
      'Bring a charger and an existing notebook you do not mind refactoring.',
      'Use only sample or public datasets during the peer handoff exercise.'
    ],
    artwork: null,
    artworkAlt: 'Geometric data-inspired placeholder illustration for Reproducible Notebook Clinic.',
    artworkVariant: 'bars'
  },
  {
    id: 'poster-showcase',
    title: 'Exhibition Poster Call',
    category: 'Showcase',
    featured: false,
    date: 'Sample Day 3 · 14:00',
    isoDate: '2026-03-16',
    venue: 'North Corridor Gallery (Sample)',
    status: 'closed',
    format: 'Display Submission',
    duration: 'All afternoon',
    shortDescription:
      'Print-ready student data posters curated for the corridor walkthrough. Marked closed to preview the deadline state.',
    description:
      'A gallery showcase highlighting student research diagrams, maps, and visual experiments. Submissions are marked closed in this prototype so reviewers can inspect how past-deadline events render across cards and detail routes.',
    schedule: [
      { time: '13:00', label: 'Print mounting and gallery prep (sample)' },
      { time: '14:00', label: 'Open corridor viewing' },
      { time: '16:00', label: 'Creator walkthroughs' }
    ],
    eligibility:
      'Sample submission window for individual or collaborative student works.',
    rules: [
      'Final posters must fit the exhibition wall template shared by the design team.',
      'Include clear source notes at the bottom of each printed sheet.'
    ],
    artwork: null,
    artworkAlt: 'Geometric data-inspired placeholder illustration for Exhibition Poster Call.',
    artworkVariant: 'grid'
  }
];

export const EVENT_CATEGORIES = ['All', 'Challenge', 'Workshop', 'Competition', 'Talk', 'Showcase'];

export const EVENT_STATUS_LABELS = {
  open: 'Open',
  full: 'Full',
  closed: 'Closed'
};
