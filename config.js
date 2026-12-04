// Instance configuration for OpenQuizzer.
// Edit this file to customize your quiz — title, description, and content catalog.
// See README.md for the full content format.

export const CONFIG = {
  title: "ISTDA 2026 — Problem Sets 1–9",
  description:
    "A revision quiz covering sampling, regression, survival analysis, likelihood, and R code across all nine problem sets.",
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
      title: "Problem Set 1: Sampling & Inference",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 2,
      title: "Problem Set 2: Linear Regression",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 3,
      title: "Problem Set 3: Multiple Linear Regression",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 4,
      title: "Problem Set 4: Binary Outcomes & Proportions",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 5,
      title: "Problem Set 5: Logistic Regression",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 6,
      title: "Problem Set 6: Rates & Poisson Regression",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 7,
      title: "Problem Set 7: Survival Analysis",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 8,
      title: "Problem Set 8: Multiple Cox & Likelihood",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
    {
      id: 9,
      title: "Problem Set 9: Likelihood, Bayesian & Missing Data",
      chapters: [
        { num: 1, title: "Part A: Consolidating Concepts", ready: true },
      ],
    },
  ],
};
