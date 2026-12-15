import { homeQuestions, type HomeQuestion } from "./homeQuestions";

// Selections from the existing queue; the questions themselves stay authored
// in homeQuestions.ts. Each shared group URL has its own arrival pool.
export const mediaLabQuestionIds = {
  "social-algorithms": [1, 2, 3, 9, 17],
  "cyborg-psychology": [10, 11, 13, 15, 16],
  "critical-matter": [1, 2, 19, 20, 21],
} as const;

const selectedIds = new Set<number>(Object.values(mediaLabQuestionIds).flat());
export const mediaLabQuestions = homeQuestions.filter(question => selectedIds.has(question.id));

export function getMediaLabQuestionPool(pathname: string): HomeQuestion[] {
  const slug = pathname.split("/")[2];
  const ids: readonly number[] | undefined = Object.hasOwn(mediaLabQuestionIds, slug)
    ? mediaLabQuestionIds[slug as keyof typeof mediaLabQuestionIds]
    : undefined;
  return ids ? mediaLabQuestions.filter(question => ids.includes(question.id)) : mediaLabQuestions;
}

export function getRandomMediaLabQuestion(pathname: string, random = Math.random): HomeQuestion {
  const questions = getMediaLabQuestionPool(pathname);
  return questions[Math.floor(random() * questions.length)];
}
