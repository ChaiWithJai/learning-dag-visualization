// Learning DAG Data Structure
// Based on Gagné × Bloom × Kirkpatrick framework

export interface LearningNode {
  id: string;
  lessonId: number;
  gagneEvent: number; // 1-9
  bloomLevel: number; // 1-6
  label: string;
  prerequisites: string[];
  kirkpatrickEvidence: number; // 1-4
}

export const GAGNE_EVENTS = [
  "1. Gain Attention",
  "2. Inform Objectives",
  "3. Stimulate Prior Knowledge",
  "4. Present Content",
  "5. Provide Learning Guidance",
  "6. Elicit Performance",
  "7. Provide Feedback",
  "8. Assess Performance",
  "9. Enhance Retention"
];

export const BLOOM_LEVELS = [
  "1. Remember",
  "2. Understand",
  "3. Apply",
  "4. Analyze",
  "5. Evaluate",
  "6. Create"
];

export const KIRKPATRICK_LEVELS = [
  "L1: Reaction",
  "L2: Learning",
  "L3: Behavior",
  "L4: Results"
];

// Sample course data showing the spiral progression
export const sampleCourseNodes: LearningNode[] = [
  // Lesson 1 - Foundation (Remember level)
  { id: "L1-E1", lessonId: 1, gagneEvent: 1, bloomLevel: 1, label: "Hook: Why this matters", prerequisites: [], kirkpatrickEvidence: 1 },
  { id: "L1-E2", lessonId: 1, gagneEvent: 2, bloomLevel: 1, label: "Set objectives", prerequisites: ["L1-E1"], kirkpatrickEvidence: 1 },
  { id: "L1-E3", lessonId: 1, gagneEvent: 3, bloomLevel: 1, label: "Connect to prior knowledge", prerequisites: ["L1-E2"], kirkpatrickEvidence: 1 },
  { id: "L1-E4", lessonId: 1, gagneEvent: 4, bloomLevel: 1, label: "Present core concepts", prerequisites: ["L1-E3"], kirkpatrickEvidence: 2 },

  // Lesson 2 - Understanding
  { id: "L2-E3", lessonId: 2, gagneEvent: 3, bloomLevel: 2, label: "Recall Lesson 1", prerequisites: ["L1-E4"], kirkpatrickEvidence: 1 },
  { id: "L2-E4", lessonId: 2, gagneEvent: 4, bloomLevel: 2, label: "Explain relationships", prerequisites: ["L2-E3"], kirkpatrickEvidence: 2 },
  { id: "L2-E5", lessonId: 2, gagneEvent: 5, bloomLevel: 2, label: "Guided examples", prerequisites: ["L2-E4"], kirkpatrickEvidence: 2 },

  // Lesson 3 - Apply
  { id: "L3-E4", lessonId: 3, gagneEvent: 4, bloomLevel: 3, label: "Demonstrate application", prerequisites: ["L2-E5"], kirkpatrickEvidence: 2 },
  { id: "L3-E5", lessonId: 3, gagneEvent: 5, bloomLevel: 3, label: "Practice scenarios", prerequisites: ["L3-E4"], kirkpatrickEvidence: 2 },
  { id: "L3-E6", lessonId: 3, gagneEvent: 6, bloomLevel: 3, label: "First hands-on exercise", prerequisites: ["L3-E5"], kirkpatrickEvidence: 2 },
  { id: "L3-E7", lessonId: 3, gagneEvent: 7, bloomLevel: 3, label: "Immediate feedback", prerequisites: ["L3-E6"], kirkpatrickEvidence: 2 },

  // Lesson 5 - Analyze
  { id: "L5-E4", lessonId: 5, gagneEvent: 4, bloomLevel: 4, label: "Break down complexity", prerequisites: ["L3-E7"], kirkpatrickEvidence: 2 },
  { id: "L5-E5", lessonId: 5, gagneEvent: 5, bloomLevel: 4, label: "Analytical framework", prerequisites: ["L5-E4"], kirkpatrickEvidence: 2 },
  { id: "L5-E6", lessonId: 5, gagneEvent: 6, bloomLevel: 4, label: "Case study analysis", prerequisites: ["L5-E5"], kirkpatrickEvidence: 2 },

  // Lesson 7 - Evaluate
  { id: "L7-E5", lessonId: 7, gagneEvent: 5, bloomLevel: 5, label: "Evaluation criteria", prerequisites: ["L5-E6"], kirkpatrickEvidence: 2 },
  { id: "L7-E6", lessonId: 7, gagneEvent: 6, bloomLevel: 5, label: "Critique exercise", prerequisites: ["L7-E5"], kirkpatrickEvidence: 3 },
  { id: "L7-E7", lessonId: 7, gagneEvent: 7, bloomLevel: 5, label: "Peer review", prerequisites: ["L7-E6"], kirkpatrickEvidence: 3 },
  { id: "L7-E8", lessonId: 7, gagneEvent: 8, bloomLevel: 5, label: "Assessment checkpoint", prerequisites: ["L7-E7"], kirkpatrickEvidence: 2 },

  // Lesson 10 - Create
  { id: "L10-E5", lessonId: 10, gagneEvent: 5, bloomLevel: 6, label: "Design guidance", prerequisites: ["L7-E8"], kirkpatrickEvidence: 2 },
  { id: "L10-E6", lessonId: 10, gagneEvent: 6, bloomLevel: 6, label: "Capstone project", prerequisites: ["L10-E5"], kirkpatrickEvidence: 3 },
  { id: "L10-E7", lessonId: 10, gagneEvent: 7, bloomLevel: 6, label: "Expert feedback", prerequisites: ["L10-E6"], kirkpatrickEvidence: 3 },
  { id: "L10-E8", lessonId: 10, gagneEvent: 8, bloomLevel: 6, label: "Final assessment", prerequisites: ["L10-E7"], kirkpatrickEvidence: 2 },
  { id: "L10-E9", lessonId: 10, gagneEvent: 9, bloomLevel: 6, label: "Transfer to real-world", prerequisites: ["L10-E8"], kirkpatrickEvidence: 4 },
];

// Color schemes
export const BLOOM_COLORS = [
  "#6366f1", // Remember - Indigo
  "#8b5cf6", // Understand - Violet
  "#a855f7", // Apply - Purple
  "#d946ef", // Analyze - Fuchsia
  "#ec4899", // Evaluate - Pink
  "#f43f5e", // Create - Rose
];

export const KIRKPATRICK_COLORS = [
  "#22c55e", // L1 Reaction - Green
  "#3b82f6", // L2 Learning - Blue
  "#f59e0b", // L3 Behavior - Amber
  "#ef4444", // L4 Results - Red
];
