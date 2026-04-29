import { RoadmapPageContent } from "@/components/skillpath/RoadmapPageContent";
import { careerPaths } from "@/lib/mock/careerPaths";
import { mockProvider } from "@/lib/ai/mockProvider";
import type { UserProfileInput } from "@/types/skillpath";

const demoProfile: UserProfileInput = {
  name: "Demo User",
  country: "Germany",
  city: "Berlin",
  preferredInterfaceLanguage: "en",
  currentProfession: "career changer",
  pastExperience: "Practical work experience with transferable skills.",
  education: "Demo education",
  languages: "German, English",
  languagesSpoken: ["de", "en"],
  otherLanguageNotes: "",
  germanLevel: "B1",
  englishLevel: "B1",
  targetSalary: "35000",
  preferredWorkType: "any",
  physicalWorkAllowed: true,
  itInterest: 6,
  weeklyLearningHours: 8,
  relocationRadius: "25 km",
  cvText: "",
};

export function generateStaticParams() {
  return careerPaths.map((career) => ({ careerId: career.id }));
}

export default async function RoadmapPage({ params }: { params: { careerId: string } }) {
  const career = careerPaths.find((item) => item.id === params.careerId) ?? careerPaths[0];
  const roadmap = await mockProvider.buildRoadmap(demoProfile, career.id);

  return <RoadmapPageContent roadmap={roadmap} />;
}

