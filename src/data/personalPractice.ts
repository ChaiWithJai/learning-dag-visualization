// Personal Practice Map - Where YOU Spend Your Instructional Design Energy
// Each node represents a learning moment you design

export interface LearningMoment {
  id: string;
  label: string;
  description: string;

  // Position in 3D space
  gagneEvent: number;      // X: Which Gagné event (1-9)
  bloomLevel: number;      // Y: Target cognitive level (1-6)
  kirkpatrickLevel: number; // Z: When you measure (1-4)

  // Metadata
  frequency: 'rare' | 'occasional' | 'frequent' | 'constant';
  aiAssisted: boolean;     // Is AI helping with this?
  dependencies: string[];  // IDs of prerequisite moments
}

// Example: A typical instructional designer's practice
export const MY_PRACTICE: LearningMoment[] = [
  // Prepare Phase (Gagné 1-3)
  {
    id: "hook",
    label: "Opening Hook",
    description: "Grab attention with a story or provocative question",
    gagneEvent: 1,
    bloomLevel: 2,
    kirkpatrickLevel: 1,
    frequency: 'constant',
    aiAssisted: true,
    dependencies: []
  },
  {
    id: "objectives",
    label: "Share Objectives",
    description: "Tell learners what they'll be able to do",
    gagneEvent: 2,
    bloomLevel: 1,
    kirkpatrickLevel: 1,
    frequency: 'constant',
    aiAssisted: false,
    dependencies: ["hook"]
  },
  {
    id: "prior-knowledge",
    label: "Activate Prior Knowledge",
    description: "Connect to what they already know",
    gagneEvent: 3,
    bloomLevel: 2,
    kirkpatrickLevel: 1,
    frequency: 'frequent',
    aiAssisted: true,
    dependencies: ["objectives"]
  },

  // Present Phase (Gagné 4)
  {
    id: "concept-intro",
    label: "Introduce Concept",
    description: "Present the core idea clearly",
    gagneEvent: 4,
    bloomLevel: 2,
    kirkpatrickLevel: 1,
    frequency: 'constant',
    aiAssisted: true,
    dependencies: ["prior-knowledge"]
  },
  {
    id: "worked-example",
    label: "Worked Example",
    description: "Show how experts do it",
    gagneEvent: 4,
    bloomLevel: 3,
    kirkpatrickLevel: 1,
    frequency: 'frequent',
    aiAssisted: true,
    dependencies: ["concept-intro"]
  },

  // Practice Phase (Gagné 5-7)
  {
    id: "guided-practice",
    label: "Guided Practice",
    description: "Scaffolded exercises with support",
    gagneEvent: 5,
    bloomLevel: 3,
    kirkpatrickLevel: 2,
    frequency: 'constant',
    aiAssisted: true,
    dependencies: ["worked-example"]
  },
  {
    id: "independent-practice",
    label: "Independent Practice",
    description: "Solo work to build fluency",
    gagneEvent: 6,
    bloomLevel: 3,
    kirkpatrickLevel: 2,
    frequency: 'frequent',
    aiAssisted: false,
    dependencies: ["guided-practice"]
  },
  {
    id: "peer-feedback",
    label: "Peer Feedback",
    description: "Learners critique each other's work",
    gagneEvent: 7,
    bloomLevel: 5,
    kirkpatrickLevel: 2,
    frequency: 'occasional',
    aiAssisted: false,
    dependencies: ["independent-practice"]
  },
  {
    id: "ai-feedback",
    label: "AI Feedback Loop",
    description: "Immediate, personalized feedback from AI",
    gagneEvent: 7,
    bloomLevel: 4,
    kirkpatrickLevel: 2,
    frequency: 'frequent',
    aiAssisted: true,
    dependencies: ["independent-practice"]
  },

  // Apply Phase (Gagné 8-9)
  {
    id: "assessment",
    label: "Performance Assessment",
    description: "Verify they can do it",
    gagneEvent: 8,
    bloomLevel: 4,
    kirkpatrickLevel: 2,
    frequency: 'frequent',
    aiAssisted: false,
    dependencies: ["peer-feedback", "ai-feedback"]
  },
  {
    id: "real-project",
    label: "Real-World Project",
    description: "Apply to an actual problem they have",
    gagneEvent: 9,
    bloomLevel: 6,
    kirkpatrickLevel: 3,
    frequency: 'occasional',
    aiAssisted: false,
    dependencies: ["assessment"]
  },
  {
    id: "reflection",
    label: "Reflection & Transfer",
    description: "Articulate what they learned and how to use it",
    gagneEvent: 9,
    bloomLevel: 5,
    kirkpatrickLevel: 3,
    frequency: 'frequent',
    aiAssisted: true,
    dependencies: ["real-project"]
  },
  {
    id: "follow-up",
    label: "30-Day Follow-up",
    description: "Check if they're still using it",
    gagneEvent: 9,
    bloomLevel: 5,
    kirkpatrickLevel: 4,
    frequency: 'rare',
    aiAssisted: true,
    dependencies: ["reflection"]
  }
];

// Frequency to visual properties
export const FREQUENCY_SIZE: Record<string, number> = {
  rare: 0.3,
  occasional: 0.5,
  frequent: 0.8,
  constant: 1.0
};

// Colors for phases
export const PHASE_COLORS: Record<string, string> = {
  prepare: "#6366f1",
  present: "#8b5cf6",
  practice: "#d946ef",
  apply: "#f43f5e"
};
