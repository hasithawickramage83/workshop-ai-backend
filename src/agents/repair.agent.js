import { analyzeDamage } from "../services/ai.service.js";
import { hybridEngine } from "../services/hybrid.engine.js";
import { prisma } from "../config/db.js";

export const repairAgent = async (text) => {

  // AI analysis
  const ai = await analyzeAI(text);

  const parts = ai.parts || ai.damages || [];

  // Hybrid logic
  const result = await hybridEngine(parts);

  // Save report
  await prisma.damageReport.create({
    data: {
      inputText: text,
      aiResult: ai
    }
  });

  return {
    ai,
    result
  };
};