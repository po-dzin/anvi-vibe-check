const POSITIVE_WORDS = [
  "calm",
  "great",
  "good",
  "grateful",
  "joy",
  "happy",
  "excited",
  "proud",
  "win",
  "relieved",
  "hopeful",
  "energized"
];

const NEGATIVE_WORDS = [
  "bad",
  "angry",
  "anxious",
  "sad",
  "upset",
  "tired",
  "stressed",
  "overwhelmed",
  "frustrated",
  "hate",
  "drained",
  "lonely"
];

function countMatches(text, keywords) {
  const normalized = text.toLowerCase();

  return keywords.reduce((count, keyword) => {
    return normalized.includes(keyword) ? count + 1 : count;
  }, 0);
}

export function categorizeSentiment(text) {
  const trimmed = text.trim();

  if (!trimmed) {
    return "Neutral";
  }

  const positiveScore = countMatches(trimmed, POSITIVE_WORDS);
  const negativeScore = countMatches(trimmed, NEGATIVE_WORDS);

  if (positiveScore > negativeScore) {
    return "Positive";
  }

  if (negativeScore > positiveScore) {
    return "Negative";
  }

  return "Neutral";
}

export function scoreReflection(text) {
  return {
    sentiment: categorizeSentiment(text)
  };
}
