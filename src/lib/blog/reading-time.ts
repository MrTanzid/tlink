/**
 * Utility to calculate real-time reading duration and word counts
 */
export function calculateReadingTime(content: string, wordsPerMinute: number = 220) {
  if (!content) {
    return {
      words: 0,
      minutes: 1,
      text: "1 min read",
    };
  }

  // Strip code blocks
  const withoutCode = content.replace(/```[\s\S]*?```/g, "");

  // Strip markdown links [text](url) -> text
  const withoutLinks = withoutCode.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

  // Strip markdown symbols and punctuation
  const cleanText = withoutLinks
    .replace(/[#*`_~>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = cleanText ? cleanText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));

  return {
    words,
    minutes,
    text: `${minutes} min read`,
  };
}

