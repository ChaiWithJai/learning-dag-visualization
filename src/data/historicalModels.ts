// Historical Learning Models - The "Recipe" Each Era Used
// Shows how different decades combined Gagné, Bloom, and Kirkpatrick

export interface EraRecipe {
  id: string;
  years: string;
  name: string;
  tagline: string;
  color: string;

  // The "recipe" - which parts of each framework this era emphasized
  recipe: {
    gagneEvents: number[];      // Which of the 9 events (1-9) were emphasized
    bloomRange: [number, number]; // Min-max Bloom levels targeted (1-6)
    kirkpatrickFocus: number;   // Primary measurement level (1-4)
  };

  // Simple descriptions
  whatWorked: string;
  whatFailed: string;
  modernLegacy: string;
}

export const HISTORICAL_ERAS: EraRecipe[] = [
  {
    id: "behaviorist",
    years: "1950s-60s",
    name: "Behaviorist Era",
    tagline: "Knowledge is transferred",
    color: "#6366f1",
    recipe: {
      gagneEvents: [1, 2, 3, 4],  // Gain attention → Present content
      bloomRange: [1, 2],         // Remember, Understand
      kirkpatrickFocus: 1,        // Reaction (did they like it?)
    },
    whatWorked: "Scalable training, measurable recall, standardized delivery",
    whatFailed: "Passive learners, no higher-order thinking, no transfer",
    modernLegacy: "Bloom's Taxonomy, spaced repetition apps, gamification"
  },
  {
    id: "humanistic",
    years: "1970s",
    name: "Humanistic Era",
    tagline: "Growth is experienced",
    color: "#8b5cf6",
    recipe: {
      gagneEvents: [3, 5],        // Stimulate recall, Provide guidance
      bloomRange: [4, 5],         // Analyze, Evaluate (self-reflection)
      kirkpatrickFocus: 1,        // Reaction (how did it feel?)
    },
    whatWorked: "Self-directed learning, emotional engagement, whole-person growth",
    whatFailed: "Hard to measure, hard to scale, no clear ROI",
    modernLegacy: "Executive coaching, psychological safety, transformational learning"
  },
  {
    id: "competency",
    years: "1980s",
    name: "Competency Era",
    tagline: "Skills are practiced",
    color: "#a855f7",
    recipe: {
      gagneEvents: [5, 6, 7, 8],  // Guide → Practice → Feedback → Assess
      bloomRange: [3, 3],         // Apply (observable performance)
      kirkpatrickFocus: 2,        // Learning (can they do it?)
    },
    whatWorked: "Systematic design, job-linked skills, measurable competencies",
    whatFailed: "Checkbox compliance, disconnected from real work",
    modernLegacy: "ADDIE, Gagné's 9 Events, Kirkpatrick's 4 Levels, LMS"
  },
  {
    id: "constructivist",
    years: "1990s",
    name: "Constructivist Era",
    tagline: "Understanding is built",
    color: "#d946ef",
    recipe: {
      gagneEvents: [5, 6, 7],     // Guide → Elicit → Feedback (learner-led)
      bloomRange: [4, 5],         // Analyze, Evaluate
      kirkpatrickFocus: 2,        // Learning (can they solve problems?)
    },
    whatWorked: "Deep understanding, contextual learning, better transfer",
    whatFailed: "Time-intensive, hard to standardize, messy",
    modernLegacy: "PBL, case studies, bootcamps, cohort models"
  },
  {
    id: "blended",
    years: "2000s",
    name: "Blended Era",
    tagline: "Learning is mixed",
    color: "#ec4899",
    recipe: {
      gagneEvents: [1, 2, 3, 4, 5, 6, 7, 8, 9], // All events, mixed modalities
      bloomRange: [2, 4],         // Understand → Analyze
      kirkpatrickFocus: 3,        // Behavior (did they change on the job?)
    },
    whatWorked: "Scale + human touch, data from LMS, flexible delivery",
    whatFailed: "Content graveyards, low completion, no real integration",
    modernLegacy: "Hybrid learning, learning analytics, xAPI"
  },
  {
    id: "community",
    years: "2010s",
    name: "Community Era",
    tagline: "Transformation is communal",
    color: "#f43f5e",
    recipe: {
      gagneEvents: [6, 7, 8, 9],  // Elicit → Feedback → Assess → Transfer (peer-driven)
      bloomRange: [4, 5],         // Analyze, Evaluate (through peers)
      kirkpatrickFocus: 3,        // Behavior (identity shift)
    },
    whatWorked: "Peer accountability, belonging, alumni networks",
    whatFailed: "Community fatigue, not everyone thrives in groups",
    modernLegacy: "Maven, On Deck, Reforge, cohort-based courses"
  },
  {
    id: "ai-augmented",
    years: "2020s",
    name: "AI-Augmented Era",
    tagline: "AI handles info, humans handle transformation",
    color: "#fb923c",
    recipe: {
      gagneEvents: [5, 6, 7, 8, 9], // Human: Guide → Transfer (AI handles 1-4)
      bloomRange: [5, 6],         // Evaluate, Create
      kirkpatrickFocus: 4,        // Results (did business outcomes improve?)
    },
    whatWorked: "Infinite patience, personalized pacing, human focus on meaning",
    whatFailed: "Over-automation risk, optimizing wrong metrics",
    modernLegacy: "We're writing it now"
  }
];

// Gagné's 9 Events - the X-axis of instruction
export const GAGNE_EVENTS = [
  { id: 1, name: "Gain Attention", short: "Attention", phase: "prepare" },
  { id: 2, name: "Inform Objectives", short: "Objectives", phase: "prepare" },
  { id: 3, name: "Stimulate Recall", short: "Recall", phase: "prepare" },
  { id: 4, name: "Present Content", short: "Content", phase: "present" },
  { id: 5, name: "Provide Guidance", short: "Guide", phase: "practice" },
  { id: 6, name: "Elicit Performance", short: "Practice", phase: "practice" },
  { id: 7, name: "Provide Feedback", short: "Feedback", phase: "practice" },
  { id: 8, name: "Assess Performance", short: "Assess", phase: "apply" },
  { id: 9, name: "Enhance Transfer", short: "Transfer", phase: "apply" },
];

// Bloom's Taxonomy - the Y-axis of cognitive depth
export const BLOOM_LEVELS = [
  { id: 1, name: "Remember", verb: "recall", color: "#ef4444" },
  { id: 2, name: "Understand", verb: "explain", color: "#f97316" },
  { id: 3, name: "Apply", verb: "use", color: "#eab308" },
  { id: 4, name: "Analyze", verb: "compare", color: "#22c55e" },
  { id: 5, name: "Evaluate", verb: "judge", color: "#3b82f6" },
  { id: 6, name: "Create", verb: "design", color: "#8b5cf6" },
];

// Kirkpatrick's 4 Levels - the Z-axis of measurement timing
export const KIRKPATRICK_LEVELS = [
  { id: 1, name: "Reaction", question: "Did they like it?", timing: "Immediate" },
  { id: 2, name: "Learning", question: "Did they learn it?", timing: "End of session" },
  { id: 3, name: "Behavior", question: "Do they use it?", timing: "30-90 days" },
  { id: 4, name: "Results", question: "Did it matter?", timing: "6+ months" },
];
