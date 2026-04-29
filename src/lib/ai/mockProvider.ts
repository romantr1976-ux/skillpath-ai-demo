import { careerPaths } from "@/lib/mock/careerPaths";
import { getCareerMatches } from "@/lib/scoring/publicDemoScoring";
import { generateBewerbungMock } from "@/lib/documents/generateBewerbungMock";
import { generateCvSummaryMock } from "@/lib/documents/generateCvSummaryMock";
import type { AiProvider, UserProfileInput } from "./types";

function includesAny(text: string, words: string[]) {
  const normalized = text.toLowerCase();
  return words.some((word) => normalized.includes(word));
}

function inferTransferableSkills(input: UserProfileInput) {
  const source = `${input.currentProfession} ${input.pastExperience} ${input.cvText}`;

  if (includesAny(source, ["mechanic", "automotive", "kfz", "mechatroniker"])) {
    return {
      hard: ["Diagnostics", "Tool handling", "Quality control", "Technical documentation"],
      soft: ["Problem solving", "Customer communication", "Reliability"],
      transferable: ["Technical thinking", "Process discipline", "Safety awareness", "Hands-on troubleshooting"],
      directions: ["Servicetechniker", "Junior QA Tester", "PV/Solar Monteur"],
    };
  }

  if (includesAny(source, ["teacher", "trainer", "instructor", "lehrer"])) {
    return {
      hard: ["Lesson planning", "Assessment", "Presentation", "Structured documentation"],
      soft: ["Explanation", "Communication", "Patience", "Analytical thinking"],
      transferable: ["Structured learning design", "Feedback culture", "Stakeholder communication"],
      directions: ["AI Content Operator", "IT Support Specialist", "Kundenservice Mitarbeiter"],
    };
  }

  if (includesAny(source, ["driver", "logistics", "delivery", "fahrer"])) {
    return {
      hard: ["Route planning", "Logistics coordination", "Time tracking", "Customer handover"],
      soft: ["Responsibility", "Punctuality", "Calm under pressure"],
      transferable: ["Operational planning", "Customer contact", "Time management", "Safety mindset"],
      directions: ["Logistics Coordinator", "Lagerlogistik Mitarbeiter", "IT Support Specialist"],
    };
  }

  if (includesAny(source, ["sales", "retail", "account", "verkauf"])) {
    return {
      hard: ["CRM basics", "Customer discovery", "Pipeline follow-up", "Product explanation"],
      soft: ["Persuasion", "Listening", "Resilience", "Commercial awareness"],
      transferable: ["Customer communication", "Needs analysis", "Objection handling"],
      directions: ["Kundenservice Mitarbeiter", "Bürokraft", "AI Content Operator"],
    };
  }

  if (includesAny(source, ["warehouse", "lager", "forklift", "inventory"])) {
    return {
      hard: ["Inventory handling", "Picking and packing", "Process compliance", "Shift coordination"],
      soft: ["Accuracy", "Teamwork", "Reliability"],
      transferable: ["Operational discipline", "Quality checks", "Workflow awareness"],
      directions: ["Lagerlogistik Mitarbeiter", "CNC Maschinenbediener", "Logistics Coordinator"],
    };
  }

  if (includesAny(source, ["accounting", "bookkeeping", "finance", "buchhaltung"])) {
    return {
      hard: ["Excel", "Invoice review", "Data accuracy", "Reporting basics"],
      soft: ["Attention to detail", "Structured thinking", "Confidentiality"],
      transferable: ["Numerical reasoning", "Data hygiene", "Process control"],
      directions: ["Junior Data Analyst", "Bürokraft", "No-code Automation Specialist"],
    };
  }

  return {
    hard: ["Documentation", "Basic digital tools", "Process follow-through"],
    soft: ["Communication", "Reliability", "Learning ability"],
    transferable: ["Problem solving", "Structured work", "Customer orientation"],
    directions: ["IT Support Specialist", "Junior QA Tester", "Bürokraft"],
  };
}

function localizedSummary(input: UserProfileInput) {
  const name = input.name || "This user";
  const summaries: Record<string, string> = {
    de: `${name} beginnt nicht bei null. Die bisherigen Erfahrungen können in praktische Fähigkeiten für einen realistischen Berufswechsel übersetzt werden.`,
    uk: `${name} не починає з нуля. Попередній досвід можна перетворити на практичні навички для реалістичного кар'єрного переходу.`,
    ru: `${name} не начинает с нуля. Прошлый опыт можно перевести в практические навыки для реалистичного карьерного перехода.`,
  };

  return (
    summaries[input.preferredInterfaceLanguage] ??
    `${name} is not starting from zero. Their previous experience can be translated into practical skills for a realistic career transition.`
  );
}

function localizedAnalysisIntros(input: UserProfileInput) {
  const intros: Record<
    string,
    {
      strengthsIntro: string;
      constraintsIntro: string;
      recommendedDirectionsIntro: string;
    }
  > = {
    de: {
      strengthsIntro: "Diese Stärken stammen aus sichtbaren Demo-Signalen und übertragbarer Erfahrung.",
      constraintsIntro: "Diese Einschränkungen helfen, den Lernplan realistisch zu halten.",
      recommendedDirectionsIntro: "Diese Richtungen sind Demo-Vorschläge, keine verbindliche Berufsberatung.",
    },
    uk: {
      strengthsIntro: "Ці сильні сторони базуються на видимих demo signals і переносимому досвіді.",
      constraintsIntro: "Ці обмеження допомагають зробити навчальний план реалістичним.",
      recommendedDirectionsIntro: "Це demo-рекомендації, а не офіційна кар'єрна консультація.",
    },
    ru: {
      strengthsIntro: "Эти сильные стороны основаны на видимых demo signals и переносимом опыте.",
      constraintsIntro: "Эти ограничения помогают сделать учебный план реалистичным.",
      recommendedDirectionsIntro: "Это demo-рекомендации, а не официальная карьерная консультация.",
    },
  };

  return (
    intros[input.preferredInterfaceLanguage] ?? {
      strengthsIntro: "These strengths come from visible demo signals and transferable experience.",
      constraintsIntro: "These constraints help keep the roadmap realistic.",
      recommendedDirectionsIntro: "These are demo recommendations, not formal career advice.",
    }
  );
}

export const mockProvider: AiProvider = {
  async analyzeProfile(input) {
    const inferred = inferTransferableSkills(input);

    return {
      summary: localizedSummary(input),
      ...localizedAnalysisIntros(input),
      hardSkills: inferred.hard,
      softSkills: inferred.soft,
      transferableSkills: inferred.transferable,
      strengths: ["Existing work discipline", "Practical experience", "Clear reskilling motivation"],
      constraints: [
        `${input.weeklyLearningHours || 6} learning hours per week`,
        `Preferred work type: ${input.preferredWorkType}`,
        `Relocation radius: ${input.relocationRadius || "not specified"}`,
      ],
      recommendedDirections: inferred.directions,
    };
  },

  async matchCareers(input) {
    return getCareerMatches(input, careerPaths);
  },

  async buildRoadmap(_input, careerId) {
    const career = careerPaths.find((item) => item.id === careerId) ?? careerPaths[0];
    const qaWeeks =
      career.id === "junior-qa-tester"
        ? [
            {
              week: "Week 1",
              tasks: ["Learn what software testing is", "Write first bug report", "Learn test case basics"],
              practiceAssignments: ["Test a login form and document 3 issues"],
              expectedOutcome: "Understands basic QA vocabulary and bug report structure.",
            },
            {
              week: "Week 2",
              tasks: ["Study checklists", "Learn Jira basics", "Practice exploratory testing"],
              practiceAssignments: ["Create a checklist for a booking flow"],
              expectedOutcome: "Can organize testing work in a simple QA workflow.",
            },
            {
              week: "Week 3",
              tasks: ["Learn API testing basics", "Install Postman", "Send first API request"],
              practiceAssignments: ["Document API response checks for a public demo API"],
              expectedOutcome: "Can describe the difference between UI and API testing.",
            },
            {
              week: "Week 4",
              tasks: ["Build portfolio mini project", "Update CV", "Prepare first applications"],
              practiceAssignments: ["Publish a QA sample report as PDF"],
              expectedOutcome: "Has a small QA portfolio artifact and application-ready CV text.",
            },
          ]
        : [
            {
              week: "Week 1",
              tasks: [`Understand the ${career.title} role`, "Map existing skills", "Set learning routine"],
              practiceAssignments: ["Write a one-page skill transfer note"],
              expectedOutcome: "Clear understanding of role basics and transferable strengths.",
            },
            {
              week: "Week 2",
              tasks: ["Learn core tools", "Complete beginner exercises", "Collect vocabulary"],
              practiceAssignments: ["Create a small role-specific checklist"],
              expectedOutcome: "First practical familiarity with daily tasks.",
            },
            {
              week: "Week 3",
              tasks: ["Practice realistic scenarios", "Ask for feedback", "Improve weak areas"],
              practiceAssignments: ["Complete a simulated work task"],
              expectedOutcome: "Can perform a simple practical assignment.",
            },
            {
              week: "Week 4",
              tasks: ["Update CV", "Prepare short cover letter", "Start demo applications"],
              practiceAssignments: ["Create an application package draft"],
              expectedOutcome: "Ready to apply for entry-level opportunities.",
            },
          ];

    return {
      title: `${career.title} Roadmap`,
      summary: `A demo 90-day transition plan for ${career.title}.`,
      days30: ["Understand role basics", "Complete starter practice", "Create first portfolio artifact"],
      days60: ["Build routine", "Practice role-specific tools", "Prepare application materials"],
      days90: ["Apply to entry-level roles", "Refine interview answers", "Continue targeted skill practice"],
      weeklyPlan: qaWeeks,
    };
  },

  async generateDocuments(input, careerId, documentLanguage = "de") {
    const career = careerPaths.find((item) => item.id === careerId) ?? careerPaths[0];
    const chosenLanguage = documentLanguage || input.preferredInterfaceLanguage || "de";
    const xingSummaries: Record<string, string> = {
      de: `${input.name || "Quereinsteiger"} orientiert sich in Richtung ${career.title} und bringt übertragbare Erfahrung, Zuverlässigkeit und eine strukturierte Lern-Roadmap mit. Demo-Zusammenfassung zur Prüfung vor echter Nutzung.`,
      uk: `${input.name || "Кандидат"} переходить у напрям ${career.title} і приносить переносимий досвід, надійність та структурований план навчання. Demo summary для перевірки перед реальним використанням.`,
      ru: `${input.name || "Кандидат"} переходит в направление ${career.title} и приносит переносимый опыт, надёжность и структурированный план обучения. Demo summary для проверки перед реальным использованием.`,
    };
    const questions: Record<string, string[]> = {
      de: [
        "Welche Fähigkeiten aus Ihrem bisherigen Beruf sind für diese neue Rolle besonders relevant?",
        "Wie organisieren Sie das Lernen während Arbeitssuche oder Berufstätigkeit?",
        "Beschreiben Sie ein praktisches Problem, das Sie in Ihrer bisherigen Erfahrung gelöst haben.",
        `Warum interessieren Sie sich für ${career.title}?`,
      ],
      uk: [
        "Які навички з попередньої професії найбільш релевантні для нової ролі?",
        "Як ви організовуєте навчання під час роботи або пошуку роботи?",
        "Опишіть практичну проблему, яку ви вирішили у своєму попередньому досвіді.",
        `Чому вас цікавить ${career.title}?`,
      ],
      ru: [
        "Какие навыки из прошлой профессии наиболее релевантны для новой роли?",
        "Как вы организуете обучение во время работы или поиска работы?",
        "Опишите практическую проблему, которую вы решили в прошлом опыте.",
        `Почему вас интересует ${career.title}?`,
      ],
    };

    return {
      cvSummary: generateCvSummaryMock(input, career.title, chosenLanguage),
      bewerbung: generateBewerbungMock(input, career.title),
      xingSummary:
        xingSummaries[chosenLanguage] ??
        `${input.name || "Career changer"} is transitioning toward ${career.title}, bringing transferable experience, reliability, and a structured learning roadmap. Demo summary for review before real use.`,
      interviewQuestions:
        questions[chosenLanguage] ?? [
          "Which skills from your previous profession are most relevant for this new role?",
          "How do you organize learning while working or searching for work?",
          "Can you describe a practical problem you solved in your previous experience?",
          `Why are you interested in ${career.title}?`,
        ],
      documentLanguage: chosenLanguage,
    };
  },
};
