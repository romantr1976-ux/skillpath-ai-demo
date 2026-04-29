import type { UserProfileInput } from "@/types/skillpath";

export function generateBewerbungMock(input: UserProfileInput, careerTitle: string) {
  const name = input.name || "Max Mustermann";
  const city = input.city || "Berlin";

  return `Sehr geehrte Damen und Herren,

mit großem Interesse bewerbe ich mich für die Position als ${careerTitle}. Meine bisherige berufliche Erfahrung hat mir gezeigt, dass ich zuverlässig, lernbereit und strukturiert arbeite. Besonders wichtig ist mir, vorhandene praktische Fähigkeiten gezielt in eine neue berufliche Richtung zu übertragen.

In meiner bisherigen Tätigkeit als ${input.currentProfession || "Quereinsteiger"} konnte ich Verantwortung übernehmen, Probleme analysieren und mit Menschen klar kommunizieren. Diese Erfahrungen möchte ich nun in der Rolle ${careerTitle} einsetzen und durch gezieltes Lernen weiterentwickeln.

Ich bringe Motivation, Belastbarkeit und die Bereitschaft mit, mich schnell in neue Aufgaben einzuarbeiten. Über die Möglichkeit zu einem persönlichen Gespräch freue ich mich sehr.

Mit freundlichen Grüßen
${name}
${city}`;
}

