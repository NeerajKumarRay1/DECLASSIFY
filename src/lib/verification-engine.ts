// Mock verification engine - simulates analysis
// This can be replaced with actual AI/API calls later

export const analyzeContent = (content: string) => {
  // Simulate different analysis based on content
  const contentLower = content.toLowerCase();
  
  // Detect patterns for more realistic mock data
  const hasEmotionalWords = /terrible|amazing|shocking|unbelievable|must|urgent/i.test(content);
  const hasFactualTone = /study|research|data|according|reported/i.test(content);
  const hasUrl = /https?:\/\//i.test(content);
  
  // Generate scores with some logic
  const sourceCredibility = hasUrl ? 85 : 70;
  const factualAccuracy = hasFactualTone ? 92 : 68;
  const emotionalBias = hasEmotionalWords ? 75 : 22;
  const logicalCoherence = 84;
  const mediaAuthenticity = 88;
  const deepfakeRisk = 12;
  
  // Determine language type
  let languageType = "Neutral";
  if (hasEmotionalWords) languageType = "Persuasive";
  if (hasFactualTone) languageType = "Informative";
  
  // Calculate overall score
  const overallScore = Math.round(
    (sourceCredibility * 0.2 +
      factualAccuracy * 0.25 +
      (100 - emotionalBias) * 0.15 +
      logicalCoherence * 0.2 +
      mediaAuthenticity * 0.1 +
      (100 - deepfakeRisk) * 0.1)
  );

  return {
    overallScore,
    sourceCredibility,
    factualAccuracy,
    languageType,
    emotionalBias,
    logicalCoherence,
    mediaAuthenticity,
    deepfakeRisk,
  };
};
