export type ThemeMode = 'light' | 'dark';
export type MotionMode = 'full' | 'slow' | 'reduced';
export type InspectMode = 'off' | 'grid' | 'tokens';
export type CompareMode = 'before' | 'split' | 'after';

export type ScenarioId = 'command' | 'trust' | 'motion';

export type Scenario = {
  id: ScenarioId;
  eyebrow: string;
  title: string;
  summary: string;
  annotations: string[];
};
