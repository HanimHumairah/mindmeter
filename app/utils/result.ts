import { Result } from '../types';

export function calculateResult(totalScore: number): Result {
  if (totalScore >= 0 && totalScore <= 7) {
    return {
      title: "Balanced",
      percentage: Math.round((totalScore / 24) * 100),
      explanation: "You're managing stress well and maintaining a healthy work-life balance. Your current approach is sustainable.",
      recommendations: [
        "Continue your healthy habits and routines",
        "Share your strategies with others who might benefit",
        "Stay mindful of any changes in your stress levels"
      ]
    };
  } else if (totalScore >= 8 && totalScore <= 15) {
    return {
      title: "Overloaded",
      percentage: Math.round((totalScore / 24) * 100),
      explanation: "You're experiencing moderate stress and showing signs of being stretched thin. It's time to prioritize self-care.",
      recommendations: [
        "Set clear boundaries between work and personal time",
        "Take regular breaks throughout your day",
        "Consider delegating tasks or asking for support"
      ]
    };
  } else {
    return {
      title: "Survival Mode",
      percentage: Math.round((totalScore / 24) * 100),
      explanation: "You're showing significant signs of burnout. Your well-being needs immediate attention and support.",
      recommendations: [
        "Speak with a mental health professional or counselor",
        "Take time off to rest and recharge if possible",
        "Reevaluate your commitments and reduce your workload"
      ]
    };
  }
}
