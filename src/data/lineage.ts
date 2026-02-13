// Intellectual Lineage of Learning Theory
// The thinkers, their ideas, and how they influenced each other

export interface Thinker {
  id: string;
  name: string;
  years: string;           // e.g., "1913-2012"
  era: string;             // Which decade they most influenced
  role: string;            // e.g., "Psychologist", "Educator"
  affiliation?: string;    // e.g., "University of Chicago"
  photo?: string;          // URL to photo (optional)
}

export interface Idea {
  id: string;
  name: string;
  year: number;            // Year introduced
  era: string;             // Which decade it belongs to
  thinkerId: string;       // Who created it
  description: string;     // Brief description
  keyInsight: string;      // The core insight
  stillUsed: boolean;      // Is it still used today?
  influencedBy: string[];  // IDs of ideas that influenced this
  color: string;           // Visual color
}

export interface EraInfluence {
  era: string;
  years: string;
  dominantParadigm: string;
  keyQuestion: string;
  thinkerIds: string[];
  ideaIds: string[];
  color: string;
}

// The Thinkers
export const THINKERS: Thinker[] = [
  // Behaviorist Era (1950s-60s)
  {
    id: "skinner",
    name: "B.F. Skinner",
    years: "1904-1990",
    era: "1950s-60s",
    role: "Psychologist",
    affiliation: "Harvard"
  },
  {
    id: "bloom",
    name: "Benjamin Bloom",
    years: "1913-1999",
    era: "1950s-60s",
    role: "Educational Psychologist",
    affiliation: "University of Chicago"
  },
  {
    id: "gagne",
    name: "Robert Gagné",
    years: "1916-2002",
    era: "1950s-60s",
    role: "Educational Psychologist",
    affiliation: "Florida State"
  },
  {
    id: "mager",
    name: "Robert Mager",
    years: "1923-2020",
    era: "1950s-60s",
    role: "Instructional Designer",
    affiliation: "US Army / Industry"
  },

  // Humanistic Era (1970s)
  {
    id: "knowles",
    name: "Malcolm Knowles",
    years: "1913-1997",
    era: "1970s",
    role: "Adult Educator",
    affiliation: "Boston University"
  },
  {
    id: "kolb",
    name: "David Kolb",
    years: "1939-",
    era: "1970s",
    role: "Educational Theorist",
    affiliation: "Case Western"
  },
  {
    id: "rogers",
    name: "Carl Rogers",
    years: "1902-1987",
    era: "1970s",
    role: "Psychologist",
    affiliation: "University of Chicago"
  },

  // Competency Era (1980s)
  {
    id: "kirkpatrick",
    name: "Donald Kirkpatrick",
    years: "1924-2014",
    era: "1980s",
    role: "Professor / Consultant",
    affiliation: "University of Wisconsin"
  },
  {
    id: "merrill",
    name: "M. David Merrill",
    years: "1937-",
    era: "1980s",
    role: "Instructional Designer",
    affiliation: "Utah State"
  },

  // Constructivist Era (1990s)
  {
    id: "vygotsky",
    name: "Lev Vygotsky",
    years: "1896-1934",
    era: "1990s",  // Ideas became influential in 90s
    role: "Psychologist",
    affiliation: "Moscow University"
  },
  {
    id: "wenger",
    name: "Etienne Wenger",
    years: "1952-",
    era: "1990s",
    role: "Educational Theorist",
    affiliation: "Independent"
  },
  {
    id: "lave",
    name: "Jean Lave",
    years: "1939-",
    era: "1990s",
    role: "Anthropologist",
    affiliation: "UC Berkeley"
  },

  // Blended Era (2000s)
  {
    id: "siemens",
    name: "George Siemens",
    years: "1970-",
    era: "2000s",
    role: "Educational Theorist",
    affiliation: "Athabasca University"
  },
  {
    id: "downes",
    name: "Stephen Downes",
    years: "1959-",
    era: "2000s",
    role: "Researcher",
    affiliation: "National Research Council Canada"
  },

  // Community Era (2010s)
  {
    id: "duckworth",
    name: "Angela Duckworth",
    years: "1970-",
    era: "2010s",
    role: "Psychologist",
    affiliation: "University of Pennsylvania"
  },
  {
    id: "dweck",
    name: "Carol Dweck",
    years: "1946-",
    era: "2010s",
    role: "Psychologist",
    affiliation: "Stanford"
  },

  // AI Era (2020s)
  {
    id: "karpathy",
    name: "Andrej Karpathy",
    years: "1986-",
    era: "2020s",
    role: "AI Researcher / Educator",
    affiliation: "Tesla / OpenAI"
  },
];

// The Ideas/Frameworks
export const IDEAS: Idea[] = [
  // Behaviorist Era
  {
    id: "operant-conditioning",
    name: "Operant Conditioning",
    year: 1938,
    era: "1950s-60s",
    thinkerId: "skinner",
    description: "Behavior shaped by reinforcement and punishment",
    keyInsight: "Reward desired behaviors, they'll repeat",
    stillUsed: true,
    influencedBy: [],
    color: "#6366f1"
  },
  {
    id: "blooms-taxonomy",
    name: "Bloom's Taxonomy",
    year: 1956,
    era: "1950s-60s",
    thinkerId: "bloom",
    description: "6-level hierarchy of cognitive skills",
    keyInsight: "Learning has depth: Remember → Create",
    stillUsed: true,
    influencedBy: [],
    color: "#6366f1"
  },
  {
    id: "gagne-events",
    name: "9 Events of Instruction",
    year: 1965,
    era: "1950s-60s",
    thinkerId: "gagne",
    description: "Sequence of instructional events for a session",
    keyInsight: "Good instruction has a predictable flow",
    stillUsed: true,
    influencedBy: ["operant-conditioning"],
    color: "#6366f1"
  },
  {
    id: "behavioral-objectives",
    name: "Behavioral Objectives",
    year: 1962,
    era: "1950s-60s",
    thinkerId: "mager",
    description: "Learning goals written as observable behaviors",
    keyInsight: "If you can't observe it, you can't measure it",
    stillUsed: true,
    influencedBy: ["operant-conditioning"],
    color: "#6366f1"
  },

  // Humanistic Era
  {
    id: "andragogy",
    name: "Andragogy",
    year: 1968,
    era: "1970s",
    thinkerId: "knowles",
    description: "Adults learn differently than children",
    keyInsight: "Adults need autonomy, relevance, and experience",
    stillUsed: true,
    influencedBy: ["blooms-taxonomy"],
    color: "#8b5cf6"
  },
  {
    id: "experiential-learning",
    name: "Experiential Learning Cycle",
    year: 1984,
    era: "1970s",
    thinkerId: "kolb",
    description: "Learn through experience → reflect → conceptualize → experiment",
    keyInsight: "Learning is cyclical, not linear",
    stillUsed: true,
    influencedBy: ["andragogy"],
    color: "#8b5cf6"
  },
  {
    id: "person-centered",
    name: "Person-Centered Learning",
    year: 1969,
    era: "1970s",
    thinkerId: "rogers",
    description: "Learner's emotional state matters as much as content",
    keyInsight: "Psychological safety enables learning",
    stillUsed: true,
    influencedBy: [],
    color: "#8b5cf6"
  },

  // Competency Era
  {
    id: "kirkpatrick-levels",
    name: "4 Levels of Evaluation",
    year: 1959,
    era: "1980s",
    thinkerId: "kirkpatrick",
    description: "Measure Reaction → Learning → Behavior → Results",
    keyInsight: "Training must connect to business outcomes",
    stillUsed: true,
    influencedBy: ["behavioral-objectives"],
    color: "#a855f7"
  },
  {
    id: "component-display",
    name: "Component Display Theory",
    year: 1983,
    era: "1980s",
    thinkerId: "merrill",
    description: "Match content type to presentation strategy",
    keyInsight: "Different content needs different treatment",
    stillUsed: true,
    influencedBy: ["gagne-events", "blooms-taxonomy"],
    color: "#a855f7"
  },

  // Constructivist Era
  {
    id: "zpd",
    name: "Zone of Proximal Development",
    year: 1978,
    era: "1990s",
    thinkerId: "vygotsky",
    description: "Sweet spot between too easy and too hard",
    keyInsight: "Learning happens at the edge of capability",
    stillUsed: true,
    influencedBy: [],
    color: "#d946ef"
  },
  {
    id: "communities-of-practice",
    name: "Communities of Practice",
    year: 1991,
    era: "1990s",
    thinkerId: "wenger",
    description: "Learning through belonging to a community",
    keyInsight: "Identity and belonging drive learning",
    stillUsed: true,
    influencedBy: ["zpd", "experiential-learning"],
    color: "#d946ef"
  },
  {
    id: "situated-learning",
    name: "Situated Learning",
    year: 1991,
    era: "1990s",
    thinkerId: "lave",
    description: "Learning embedded in authentic activity",
    keyInsight: "Context is not separate from content",
    stillUsed: true,
    influencedBy: ["zpd"],
    color: "#d946ef"
  },

  // Blended Era
  {
    id: "connectivism",
    name: "Connectivism",
    year: 2005,
    era: "2000s",
    thinkerId: "siemens",
    description: "Learning as network formation",
    keyInsight: "Knowledge lives in connections, not just heads",
    stillUsed: true,
    influencedBy: ["communities-of-practice"],
    color: "#ec4899"
  },
  {
    id: "moocs",
    name: "MOOCs",
    year: 2008,
    era: "2000s",
    thinkerId: "downes",
    description: "Massive Open Online Courses",
    keyInsight: "Education can scale to millions",
    stillUsed: true,
    influencedBy: ["connectivism"],
    color: "#ec4899"
  },

  // Community Era
  {
    id: "grit",
    name: "Grit",
    year: 2007,
    era: "2010s",
    thinkerId: "duckworth",
    description: "Passion + perseverance predicts success",
    keyInsight: "Talent matters less than persistence",
    stillUsed: true,
    influencedBy: ["experiential-learning"],
    color: "#f43f5e"
  },
  {
    id: "growth-mindset",
    name: "Growth Mindset",
    year: 2006,
    era: "2010s",
    thinkerId: "dweck",
    description: "Intelligence is malleable, not fixed",
    keyInsight: "Belief about ability affects performance",
    stillUsed: true,
    influencedBy: ["person-centered"],
    color: "#f43f5e"
  },

  // AI Era
  {
    id: "ai-tutoring",
    name: "AI-Native Learning",
    year: 2023,
    era: "2020s",
    thinkerId: "karpathy",
    description: "AI handles information, humans handle transformation",
    keyInsight: "LLMs change what's worth teaching",
    stillUsed: true,
    influencedBy: ["connectivism", "communities-of-practice", "gagne-events"],
    color: "#fb923c"
  },
];

// Era summary for visualization
export const ERA_INFLUENCES: EraInfluence[] = [
  {
    era: "1950s-60s",
    years: "1950-1969",
    dominantParadigm: "Behaviorism",
    keyQuestion: "How do we measure learning?",
    thinkerIds: ["skinner", "bloom", "gagne", "mager"],
    ideaIds: ["operant-conditioning", "blooms-taxonomy", "gagne-events", "behavioral-objectives"],
    color: "#6366f1"
  },
  {
    era: "1970s",
    years: "1970-1979",
    dominantParadigm: "Humanism",
    keyQuestion: "How do adults learn differently?",
    thinkerIds: ["knowles", "kolb", "rogers"],
    ideaIds: ["andragogy", "experiential-learning", "person-centered"],
    color: "#8b5cf6"
  },
  {
    era: "1980s",
    years: "1980-1989",
    dominantParadigm: "Instructional Design",
    keyQuestion: "How do we design training systematically?",
    thinkerIds: ["kirkpatrick", "merrill"],
    ideaIds: ["kirkpatrick-levels", "component-display"],
    color: "#a855f7"
  },
  {
    era: "1990s",
    years: "1990-1999",
    dominantParadigm: "Constructivism",
    keyQuestion: "How do learners build understanding?",
    thinkerIds: ["vygotsky", "wenger", "lave"],
    ideaIds: ["zpd", "communities-of-practice", "situated-learning"],
    color: "#d946ef"
  },
  {
    era: "2000s",
    years: "2000-2009",
    dominantParadigm: "Networked Learning",
    keyQuestion: "How does technology change learning?",
    thinkerIds: ["siemens", "downes"],
    ideaIds: ["connectivism", "moocs"],
    color: "#ec4899"
  },
  {
    era: "2010s",
    years: "2010-2019",
    dominantParadigm: "Mindset & Community",
    keyQuestion: "What makes learners persist?",
    thinkerIds: ["duckworth", "dweck"],
    ideaIds: ["grit", "growth-mindset"],
    color: "#f43f5e"
  },
  {
    era: "2020s",
    years: "2020-present",
    dominantParadigm: "AI-Augmented",
    keyQuestion: "What remains uniquely human?",
    thinkerIds: ["karpathy"],
    ideaIds: ["ai-tutoring"],
    color: "#fb923c"
  }
];
