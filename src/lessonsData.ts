import { Lesson, QuizQuestion, VisualType } from "./types/lessonTypes";
import { pythonLessons } from "./data/pythonLessons";
import { numpyLessons } from "./data/numpyLessons";
import { pandasLessons } from "./data/pandasLessons";
import { cleaningLessons } from "./data/cleaningLessons";
import { edaLessons } from "./data/edaLessons";
import { visualizationLessons } from "./data/visualizationLessons";
import { statisticsLessons } from "./data/statisticsLessons";
import { sqlLessons } from "./data/sqlLessons";
import { mlFundamentalsLessons } from "./data/mlFundamentalsLessons";
import { mlAlgorithmsLessons } from "./data/mlAlgorithmsLessons";
import { modelEvaluationLessons } from "./data/modelEvaluationLessons";
import { featureEngineeringLessons } from "./data/featureEngineeringLessons";

export type { Lesson, QuizQuestion, VisualType };

export const ACADEMY_LESSONS: Lesson[] = [
  ...pythonLessons,
  ...numpyLessons,
  ...pandasLessons,
  ...cleaningLessons,
  ...edaLessons,
  ...visualizationLessons,
  ...statisticsLessons,
  ...sqlLessons,
  ...mlFundamentalsLessons,
  ...mlAlgorithmsLessons,
  ...modelEvaluationLessons,
  ...featureEngineeringLessons
];

export function getAcademyLessons(): Lesson[] {
  return ACADEMY_LESSONS;
}

export function getSeededLessons(): Lesson[] {
  return ACADEMY_LESSONS;
}
