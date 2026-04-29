import { mockProvider } from "./mockProvider";
import type { AiProvider } from "./types";

export function getAiProvider(): AiProvider {
  const provider = process.env.AI_PROVIDER ?? "mock";

  if (provider !== "mock" || !process.env.OPENAI_API_KEY) {
    return mockProvider;
  }

  return mockProvider;
}

