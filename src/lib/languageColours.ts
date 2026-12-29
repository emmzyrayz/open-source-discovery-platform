const languageColours = new Map<string, string>([
  ["javascript", "#f1e05a"],
  ["typescript", "#3178c6"],
  ["c++", "#f34b7d"],
  ["python", "#3572A5"],
  ["java", "#b07219"],
  ["go", "#00ADD8"],
  ["rust", "#dea584"],
  ["html", "#e34c26"],
  ["css", "#663399"],
  ["c", "#555555"],
  ["c#", "#7355dd"],
  ["ruby", "#701516"],
  ["php", "#4F5D95"],
]);

export function getLanguageColour(language: string): string {
  return languageColours.get(language.toLowerCase()) ?? "#94a3b8";
}
