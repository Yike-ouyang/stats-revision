// Instance configuration for OpenQuizzer.
// Edit this file to customize your quiz — title, description, and content catalog.
// See README.md for the full content format.

export const CONFIG = {
  title: "ISTDA 2026 — Problem Set 1",
  description:
    "Sampling, summarizing data, the normal and t distributions, hypothesis testing, and essential R commands.",
  // maxProblems: 10, // Optional: Limit "Practice All" sessions to this many problems
  // timeLimit: 60, // Optional: Default seconds per question (0 or omit = disabled)
  // timeLimitOptions: [45, 60, 90], // Optional: Let learners choose a timer (Off is included)
  // Optional: weighted probability for question types (default: 1)
  // typeWeights: {
  //   "multiple-choice": 1,
  //   "numeric-input": 1,
  //   "ordering": 1,
  //   "multi-select": 1,
  //   "two-stage": 1,
  // },
  units: [
    {
      id: 1,
      title: "Sampling, Summarizing Data & Inference",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
  ],
};
