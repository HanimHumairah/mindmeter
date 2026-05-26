export interface Answer {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface Result {
  title: string;
  percentage: number;
  explanation: string;
  recommendations: string[];
}
