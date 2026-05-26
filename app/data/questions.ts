import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: "How often do you feel exhausted at the end of a workday?",
    answers: [
      { text: "Rarely or never", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Almost always", score: 3 }
    ]
  },
  {
    id: 2,
    text: "Do you find it hard to disconnect from work during your free time?",
    answers: [
      { text: "Not at all", score: 0 },
      { text: "A little", score: 1 },
      { text: "Quite a bit", score: 2 },
      { text: "Extremely difficult", score: 3 }
    ]
  },
  {
    id: 3,
    text: "How motivated do you feel about your daily tasks?",
    answers: [
      { text: "Very motivated", score: 0 },
      { text: "Somewhat motivated", score: 1 },
      { text: "Not very motivated", score: 2 },
      { text: "Not motivated at all", score: 3 }
    ]
  },
  {
    id: 4,
    text: "How often do you feel irritable or short-tempered?",
    answers: [
      { text: "Rarely", score: 0 },
      { text: "Occasionally", score: 1 },
      { text: "Frequently", score: 2 },
      { text: "Almost always", score: 3 }
    ]
  },
  {
    id: 5,
    text: "How would you rate your sleep quality?",
    answers: [
      { text: "Excellent", score: 0 },
      { text: "Good", score: 1 },
      { text: "Poor", score: 2 },
      { text: "Very poor", score: 3 }
    ]
  },
  {
    id: 6,
    text: "Do you feel like your efforts are appreciated?",
    answers: [
      { text: "Yes, always", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 3 }
    ]
  },
  {
    id: 7,
    text: "How often do you experience physical symptoms like headaches or tension?",
    answers: [
      { text: "Rarely or never", score: 0 },
      { text: "Occasionally", score: 1 },
      { text: "Often", score: 2 },
      { text: "Very frequently", score: 3 }
    ]
  },
  {
    id: 8,
    text: "Do you feel overwhelmed by your responsibilities?",
    answers: [
      { text: "Not at all", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Constantly", score: 3 }
    ]
  }
];
