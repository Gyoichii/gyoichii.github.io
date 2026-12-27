import type { Project } from "./projects";

export const whynest: Project = {
  slug: "whynest",
  number: "09",
  title: "WhyNest",
  category: "Education / Interactive software",
  period: "Dec 2026 — Present",
  role: "Developer",
  team: "Personal project",
  intro: "A bilingual classroom where you can interrupt the lesson.",
  cardSummary: "Swap two words, recalibrate a scale or ask about one line of a proof. WhyNest keeps your place and your unfinished answer when you take a detour.",
  deck: "I built WhyNest for the moment when I understand every line in a worked example except the one that matters. I can stop on that line, ask a question and come back to my own attempt. The English and Chinese versions share one notebook.",
  tags: ["TypeScript", "React", "Node.js", "SQLite", "KaTeX", "Speech synthesis"],
  hero: "whynest/chase",
  systems: [
    {
      id: "word-order",
      label: "Word order",
      headline: "Who’s chasing whom?",
      summary: "Swap Cat and Dog in the first lesson on Transformers. The chase reverses. The three word counts below it stay exactly the same. That gives the student a reason to ask what a model loses when it counts words and throws away their order.",
      paragraphs: [
        "I made this the first of five experiments. The reader can hide the sentence, try to reconstruct the chase from counts alone, then bring position back into the picture. The two captures show the same exercise before and after the swap.",
      ],
      detail: "The exercise tracks the ordered sequence and computes a separate frequency table. A browser test switches the two names in both languages and checks that each count stays at one.",
      tags: ["Interactive lessons", "Sequence representations", "Browser tests"],
      media: ["whynest/chase", "whynest/swap"],
    },
    {
      id: "weighing",
      label: "Repeated measurements",
      headline: "Can nine readings fix a bad scale?",
      summary: "A parcel weighs 1,000 g. The scale has random error with a standard deviation of 60 g. Try averaging nine readings, then make the scale read 20 g too high. Watch the peak move against the 1,000 g mark.",
      paragraphs: [
        "I kept the axes fixed so a narrower curve and an off-centre curve are easy to tell apart. The small experiment here reproduces the lesson’s two controls. In the classroom, students can also compare the curves with 4,000 simulated rounds.",
      ],
      detail: "The plot assumes independent normal errors. The standard deviation of the mean is 60 divided by the square root of the number of readings. A fixed calibration error shifts every reading and survives averaging.",
      tags: ["Probability", "SVG", "Simulation"],
      media: ["whynest/scale"],
    },
    {
      id: "notebook",
      label: "Practice & speech",
      headline: "A detour that keeps your draft",
      summary: "The Japanese exercise asks whether to change trains at Shinjuku and whether the train reaches Tokyo Station. Tap で or に to hear just the particle, then play its whole sentence to hear how the verb changes the choice.",
      paragraphs: [
        "A learner can leave an answer half written, check a passage and resume. The original problem and its variation keep separate drafts, hints and solution history. A follow-up belongs to the passage that prompted it.",
        "The December development build has 30 courses, 724 bilingual lessons and 4,408 end-of-lesson questions. I count a lesson once across both languages. The course list ranges from spoken Cantonese to algorithms and probability.",
      ],
      detail: "The Node.js server stores notebook state in SQLite. The browser checks cover switching between the original and a variation, refreshing mid-exercise and returning to the saved text. The speech controls separate a word from its surrounding sentence.",
      tags: ["Draft recovery", "Bilingual content", "Text to speech"],
      media: ["whynest/transfer", "whynest/classroom"],
    },
  ],
};
