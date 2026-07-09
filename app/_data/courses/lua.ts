export type Stage = {
  id: number;
  title: string;
  learningObjective: string;
  detailedConcept: string;
  category: string;
  exercise: {
    title: string;
    description: string;
    starterCode: string;
  };
  aiRubric: string;
};

// Placeholder data agar komponen dashboard tidak error.
// Data utama seharusnya berasal dari app/dashboard/lua.ts.
export const COURSES_LUA: Stage[] = [];


