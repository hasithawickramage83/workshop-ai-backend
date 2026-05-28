import { analyzeDamage } from "../services/ai.service.js";
import { hybridEngine } from "../services/hybrid.engine.js";
import { prisma } from "../config/db.js";

export const processDamage = async (req, res) => {
  try {
    const { text } = req.body;

    // 1. AI analysis
    const aiResult = await analyzeDamage(text);

    console.log("AI RESULT:", aiResult);

    // 2. Hybrid DB processing (FIXED)
    const result = await hybridEngine(aiResult);

    // 3. Save report
    await prisma.damageReport.create({
      data: {
        inputText: text,
        aiResult: aiResult
      }
    });

    res.json({
      aiResult,
      result
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};