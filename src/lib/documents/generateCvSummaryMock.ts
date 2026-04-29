import type { UserProfileInput } from "@/types/skillpath";

export function generateCvSummaryMock(input: UserProfileInput, careerTitle: string, documentLanguage = "en") {
  const name = input.name || "Career changer";
  const profession = input.currentProfession || "a professional";
  const summaries: Record<string, string> = {
    de: `${name} orientiert sich beruflich in Richtung ${careerTitle}. Die bisherige Erfahrung als ${profession} bringt übertragbare Fähigkeiten in Kommunikation, Zuverlässigkeit, strukturierter Arbeit und Problemlösung mit. Demo-Ausgabe: vor echter Nutzung prüfen und anpassen.`,
    uk: `${name} переходить у напрям ${careerTitle}. Попередній досвід як ${profession} дає переносимі навички в комунікації, надійності, структурованій роботі та вирішенні проблем. Demo output: перевірити й адаптувати перед реальним використанням.`,
    ru: `${name} переходит в направление ${careerTitle}. Предыдущий опыт как ${profession} даёт переносимые навыки в коммуникации, надёжности, структурированной работе и решении проблем. Demo output: проверить и адаптировать перед реальным использованием.`,
  };

  return (
    summaries[documentLanguage] ??
    `${name} is transitioning toward ${careerTitle}. Previous experience as ${profession} provides transferable skills in communication, reliability, structured work, and problem solving. Demo output: review and adapt before real applications.`
  );
}

