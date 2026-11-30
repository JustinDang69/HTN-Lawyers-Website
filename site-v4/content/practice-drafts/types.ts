export type PracticeDraft = {
  title: string;
  description: string;
  introduction: string;
  situations: readonly string[];
  questions: readonly { question: string; answer: string }[];
};

/** Review copy only. The page renderer excludes it outside demo builds. */
export const practiceDraftStatus = "principal-review" as const;
