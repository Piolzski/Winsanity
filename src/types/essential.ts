// Available essential task categories

export type EssentialCategory =
  | 'hydration'
  | 'nutrition'
  | 'hygiene'
  | 'physical'
  | 'emotional'
  | 'social';

// Defines an essential activity

export interface Essential {
  id: string;
  title: string;
  category: EssentialCategory;
  icon: string;
}

// Stores the user's essential preferences

export interface EssentialPreference {
  essentialId: string;
  enabled: boolean;
}

// Records daily essential completion

export interface EssentialCompletion {
  essentialId: string;
  date: string;
  completed: boolean;
}

// Stores essential preferences and completion history

export interface EssentialData {
  preferences: EssentialPreference[];
  completions: EssentialCompletion[];
}