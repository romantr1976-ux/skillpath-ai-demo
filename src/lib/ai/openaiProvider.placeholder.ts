import type { AiProvider } from "./types";

// Production prompts are intentionally excluded from the public demo repository.
// A real implementation would live in a private repository or private service.
// This placeholder exists only to show the extension point for a commercial AI core.

export const openAiProviderPlaceholder: AiProvider = {
  async analyzeProfile() {
    throw new Error("OpenAI provider is not implemented in the public demo. Use AI_PROVIDER=mock.");
  },
  async matchCareers() {
    throw new Error("OpenAI provider is not implemented in the public demo. Use AI_PROVIDER=mock.");
  },
  async buildRoadmap() {
    throw new Error("OpenAI provider is not implemented in the public demo. Use AI_PROVIDER=mock.");
  },
  async generateDocuments() {
    throw new Error("OpenAI provider is not implemented in the public demo. Use AI_PROVIDER=mock.");
  },
};

