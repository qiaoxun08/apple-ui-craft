import type { Scenario } from './types';

export const scenarios: Scenario[] = [
  {
    id: 'command',
    eyebrow: 'Command Center',
    title: 'Hierarchy that answers the next question',
    summary: 'A focused daily workspace turns dense information into a clear sequence of decisions.',
    annotations: [
      'Spacing follows one compact rhythm instead of arbitrary padding.',
      'Surface depth separates navigation, work, and supporting metrics.',
      'The primary action is obvious without making every control compete.',
    ],
  },
  {
    id: 'trust',
    eyebrow: 'Trust Form',
    title: 'Forms that preserve context and confidence',
    summary: 'Labels, validation, and actions remain stable while the user completes consequential work.',
    annotations: [
      'Field states communicate cause and recovery without layout shift.',
      'The destructive path is quieter than the safe primary action.',
      'Focus, error, and success remain visible across pointer and keyboard use.',
    ],
  },
  {
    id: 'motion',
    eyebrow: 'Motion Dock',
    title: 'Movement that explains continuity',
    summary: 'Direct manipulation gains weight, interruption stays safe, and reduced motion keeps every state clear.',
    annotations: [
      'The active destination remains identifiable while the dock moves.',
      'Pressed feedback starts immediately and settles predictably.',
      'Reduced motion removes travel without removing acknowledgement.',
    ],
  },
];
